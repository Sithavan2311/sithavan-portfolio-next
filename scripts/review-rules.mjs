import fs from "node:fs";
import path from "node:path";

export const PRODUCTION_HOSTS = ["github.io"];
export const MAX_SOURCE_LINES = 600;
export const MAX_SOURCE_BYTES = 50 * 1024;
export const RULES_DOC = ".agents/skills/review-code/SKILL.md";

export const LEVEL_RANK = {
  "very-bad": 4,
  high: 3,
  medium: 2,
  low: 1,
  none: 0,
};

export const LEVEL_EMOJI = {
  "very-bad": "🤦",
  high: "🔴",
  medium: "🟠",
  low: "🟡",
};

export const RULE_LEVEL = {
  GEN1: "very-bad",
  GEN21: "very-bad",
  SEC1: "very-bad",
  GEN3: "very-bad",
  GEN4: "very-bad",
  GEN2: "high",
  GEN5: "high",
  SEC2: "high",
  GEN15: "high",
  GEN19: "high",
  PW1: "high",
  PW2: "high",
  GEN9: "medium",
  GEN16: "medium",
  GEN22: "medium",
  GEN10: "low",
  GEN11: "low",
};

const CONFLICT_START = "<".repeat(7);
const CONFLICT_MID = "=".repeat(7);
const CONFLICT_END = ">".repeat(7);

const CODE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const TS_EXTENSIONS = new Set([".ts", ".tsx", ".mts", ".cts"]);
const BINARY_EXTENSIONS = new Set([
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".zip",
  ".tar",
  ".gz",
  ".ipa",
  ".apk",
  ".aab",
  ".wasm",
  ".bin",
]);
const ALLOWED_ASSET_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".ico",
  ".gif",
  ".avif",
  ".woff",
  ".woff2",
]);

const SECRET_PATTERNS = [
  { name: "Private key header", re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { name: "AWS Access Key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "GitHub token", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/ },
  { name: "OpenAI / Stripe style key", re: /\bsk-(?:live-|test-|proj-)?[A-Za-z0-9_-]{20,}\b/ },
  {
    name: "Hardcoded secret assignment",
    re: /\b(?:api_?key|secret_?key|auth_?token|access_?token|private_?key|db_?password|password)\b\s*[:=]\s*["'][A-Za-z0-9+/=._-]{12,}["']/i,
  },
];

export function toPosix(filePath) {
  return filePath.replace(/\\/g, "/");
}

export function classifyFile(file) {
  const f = toPosix(file);
  if (
    f.startsWith("tests/") ||
    /\.(test|spec)\.(ts|tsx|js|jsx|mjs)$/.test(f) ||
    /^playwright\.config\./.test(f)
  ) {
    return "test";
  }
  if (f.startsWith("app/") || f.startsWith("components/")) {
    return f === "app/globals.css" ? "styles-and-assets" : "app-code";
  }
  if (f.startsWith("public/")) return "styles-and-assets";
  if (f.startsWith(".agents/") || f.startsWith(".claude/") || f === "AGENTS.md" || f === "CLAUDE.md") {
    return "skills-and-rules";
  }
  if (
    f.startsWith(".github/") ||
    f.startsWith(".githooks/") ||
    f.startsWith("scripts/") ||
    [
      "package.json",
      "package-lock.json",
      "next.config.ts",
      "tsconfig.json",
      "eslint.config.mjs",
      "postcss.config.mjs",
      ".gitignore",
    ].includes(f)
  ) {
    return "ci-and-tooling";
  }
  if (f.endsWith(".md") || f.endsWith(".txt") || f.startsWith("docs/")) return "docs";
  return "other";
}

function addFinding(findings, { rule, file, line = 1, problem, fix, level }) {
  findings.push({
    rule,
    level: level ?? RULE_LEVEL[rule] ?? "medium",
    where: line ? `${file}:${line}` : file,
    problem,
    fix,
  });
}

export function isSelfReviewerFile(file) {
  const f = toPosix(file);
  return (
    f === "scripts/review-code.mjs" ||
    f === "scripts/review-rules.mjs" ||
    f.startsWith(".agents/skills/review-code/")
  );
}

function readFileContent(file, refForRead, runGit) {
  if (refForRead === ":staged") return runGit(["show", `:${file}`], true) ?? "";
  if (refForRead) return runGit(["show", `${refForRead}:${file}`], true) ?? "";
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return "";
  return fs.readFileSync(file, "utf8");
}

function getFileSizeBytes(file, refForRead, runGit) {
  if (refForRead === ":staged") return Number(runGit(["cat-file", "-s", `:${file}`], true) ?? 0);
  if (refForRead) return Number(runGit(["cat-file", "-s", `${refForRead}:${file}`], true) ?? 0);
  return fs.existsSync(file) ? fs.statSync(file).size : 0;
}

export function checkFileRules(file, refForRead, findings, runGit) {
  const f = toPosix(file);
  const ext = path.posix.extname(f).toLowerCase();
  const baseName = path.posix.basename(f);
  const category = classifyFile(f);

  if (["yarn.lock", "pnpm-lock.yaml", "bun.lockb", "bun.lock"].includes(baseName)) {
    addFinding(findings, {
      rule: "GEN5",
      file: f,
      problem: `Foreign lockfile "${baseName}" found; this project uses npm (package-lock.json).`,
      fix: `Remove ${f} and keep package-lock.json as the single lockfile.`,
    });
    return;
  }

  if (
    (/^\.env(\..+)?$/.test(baseName) && !baseName.endsWith(".example")) ||
    f.startsWith(".next/") ||
    f.startsWith("out/") ||
    f.startsWith("dist/") ||
    f.startsWith("build/") ||
    (BINARY_EXTENSIONS.has(ext) && !ALLOWED_ASSET_EXTENSIONS.has(ext))
  ) {
    addFinding(findings, {
      rule: "GEN3",
      file: f,
      problem: "Environment file, build output, or binary artifact should not be tracked/committed.",
      fix: `Remove ${f} from git and ensure it is covered by .gitignore.`,
    });
    return;
  }

  if (ALLOWED_ASSET_EXTENSIONS.has(ext) || f === "package-lock.json") return;

  const sizeBytes = getFileSizeBytes(f, refForRead, runGit);
  const content = readFileContent(f, refForRead, runGit);
  const lines = content.split(/\r?\n/);

  if (category !== "docs" && (lines.length > MAX_SOURCE_LINES || sizeBytes > MAX_SOURCE_BYTES)) {
    addFinding(findings, {
      rule: "GEN2",
      file: f,
      problem: `File is very large (${lines.length} lines, ${(sizeBytes / 1024).toFixed(1)} KB).`,
      fix: "Split cohesive subcomponents, data constants, or helpers into smaller focused modules.",
    });
  }

  if (isSelfReviewerFile(f)) return;

  const isCode = CODE_EXTENSIONS.has(ext);
  const isTs = TS_EXTENSIONS.has(ext);
  const isTest = category === "test";
  const isAppOrComponent = f.startsWith("app/") || f.startsWith("components/");
  const isApiRoute = /^app\/api\/.*\/route\.(ts|js|mjs)$/.test(f);
  let hasAuthOrValidation = false;

  lines.forEach((lineText, idx) => {
    const lineNo = idx + 1;
    const trimmed = lineText.trim();

    if (
      trimmed.startsWith(CONFLICT_START) ||
      trimmed === CONFLICT_MID ||
      trimmed.startsWith(CONFLICT_END)
    ) {
      addFinding(findings, {
        rule: "GEN1",
        file: f,
        line: lineNo,
        problem: "Unresolved git conflict marker found.",
        fix: "Resolve the merge conflict cleanly and remove all conflict markers.",
      });
    }

    for (const pat of SECRET_PATTERNS) {
      if (pat.re.test(lineText) && !/example|placeholder|your[-_]/i.test(lineText)) {
        addFinding(findings, {
          rule: "SEC1",
          file: f,
          line: lineNo,
          problem: `Potential secret detected (${pat.name}). Value redacted.`,
          fix: "Remove the secret immediately, move it to environment variables, and rotate the credential.",
        });
      }
    }

    if (!isCode) return;

    if (/^\s*debugger\s*;?\s*$/.test(lineText)) {
      addFinding(findings, {
        rule: "GEN4",
        file: f,
        line: lineNo,
        problem: "`debugger` statement left in code.",
        fix: "Remove the `debugger` statement.",
      });
    }

    if (/dangerouslySetInnerHTML|\beval\s*\(|new\s+Function\s*\(/.test(lineText)) {
      addFinding(findings, {
        rule: "SEC2",
        file: f,
        line: lineNo,
        problem: "Unsafe dynamic HTML/code execution (`dangerouslySetInnerHTML`, `eval`, or `new Function`).",
        fix: "Render structured React JSX instead or sanitize explicitly with a vetted sanitizer.",
      });
    }

    if (isAppOrComponent && /\bconsole\.log\s*\(/.test(lineText)) {
      addFinding(findings, {
        rule: "GEN9",
        file: f,
        line: lineNo,
        problem: "`console.log` left in application/component code.",
        fix: "Remove debug logging or handle errors explicitly.",
      });
    }

    if (isAppOrComponent && /<img\b/.test(lineText)) {
      addFinding(findings, {
        rule: "GEN16",
        file: f,
        line: lineNo,
        problem: "Raw `<img>` element used instead of `next/image`.",
        fix: "Use `import Image from \"next/image\"` for automatic optimization and sizing.",
      });
    }

    if (
      isAppOrComponent &&
      /target=["']_blank["']/.test(lineText) &&
      !/rel=["'][^"']*noopener[^"']*["']/.test(lines.slice(Math.max(0, idx - 3), idx + 5).join(" "))
    ) {
      addFinding(findings, {
        rule: "GEN16",
        file: f,
        line: lineNo,
        problem: "`target=\"_blank\"` link missing `rel=\"noopener noreferrer\"`.",
        fix: "Add `rel=\"noopener noreferrer\"` to external links opened in a new tab.",
      });
    }

    if (/\b(?:TODO|FIXME)\b/.test(lineText) && !/#\d+|https?:\/\//.test(lineText)) {
      addFinding(findings, {
        rule: "GEN10",
        file: f,
        line: lineNo,
        problem: "`TODO`/`FIXME` comment without a linked issue number or URL.",
        fix: "Either resolve it now or reference an issue (e.g. `TODO(#12): ...`).",
      });
    }

    if (isTs && !trimmed.startsWith("//") && /(:\s*any\b|\bas\s+any\b|<any>)/.test(lineText)) {
      addFinding(findings, {
        rule: "GEN11",
        file: f,
        line: lineNo,
        problem: "Explicit TypeScript `any` weakens type safety.",
        fix: "Replace `any` with a concrete interface, union, or `unknown` with narrowing.",
      });
    }

    if (isTest) {
      if (/\b(?:test|describe|it)\.only\s*\(/.test(lineText)) {
        addFinding(findings, {
          rule: "GEN19",
          file: f,
          line: lineNo,
          problem: "`.only` left in test file; skips the rest of the suite.",
          fix: "Remove `.only` before committing.",
        });
      }
      if (/\.waitForTimeout\s*\(/.test(lineText)) {
        addFinding(findings, {
          rule: "PW1",
          file: f,
          line: lineNo,
          problem: "Arbitrary `waitForTimeout` causes flaky tests.",
          fix: "Wait for an explicit locator state, assertion, or network response instead.",
        });
      }
      for (const host of PRODUCTION_HOSTS) {
        if (lineText.includes(host) && !/PRODUCTION_HOSTS/.test(lineText)) {
          addFinding(findings, {
            rule: "PW2",
            file: f,
            line: lineNo,
            problem: `Production host "${host}" referenced in test file.`,
            fix: "Use `E2E_BASE_URL` / `http://localhost:4000` for tests.",
          });
        }
      }
    }

    if (isApiRoute && /(safeParse|parse\(|auth|session|token|headers\()/i.test(lineText)) {
      hasAuthOrValidation = true;
    }
  });

  if (isApiRoute && !hasAuthOrValidation) {
    addFinding(findings, {
      rule: "GEN15",
      file: f,
      line: 1,
      problem: "API Route Handler has no obvious input validation or auth check.",
      fix: "Validate request payloads and enforce auth/rate-limits before processing.",
    });
  }
}

export function checkCommitHygiene(rangeSpec, findings, runGit, splitLines) {
  if (!rangeSpec) return;
  const logOut = runGit(["log", "--format=%H%x09%an%x09%ae%x09%P%x09%s", rangeSpec], true);
  if (!logOut) return;

  for (const row of logOut.split(/\r?\n/).filter(Boolean)) {
    const [hash, author, email, parents, subject] = row.split("\t");
    if (/^(your name|test|user|developer)$/i.test(author) || /example\.com$/i.test(email)) {
      addFinding(findings, {
        rule: "GEN22",
        file: `commit:${hash.slice(0, 7)}`,
        line: 0,
        problem: `Placeholder commit author "${author} <${email}>" in commit "${subject}".`,
        fix: "Configure real git `user.name` and `user.email`.",
      });
    }

    const parentList = (parents || "").trim().split(/\s+/).filter(Boolean);
    if (parentList.length > 1) {
      const changed = splitLines(runGit(["diff-tree", "--no-commit-id", "--name-only", "-r", hash], true));
      for (const f of changed) {
        if (isSelfReviewerFile(f)) continue;
        const blob = runGit(["show", `${hash}:${f}`], true);
        if (!blob) continue;
        blob.split(/\r?\n/).forEach((txt, idx) => {
          const t = txt.trim();
          if (t.startsWith(CONFLICT_START) || t === CONFLICT_MID || t.startsWith(CONFLICT_END)) {
            addFinding(findings, {
              rule: "GEN21",
              file: f,
              line: idx + 1,
              problem: `Careless merge ${hash.slice(0, 7)} by ${author} ("${subject}") committed unresolved conflict markers.`,
              fix: "Revert or fix the conflicted file and re-verify the merge.",
            });
          }
        });
      }
    }
  }
}
