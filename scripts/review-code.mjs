#!/usr/bin/env node
/**
 * Deterministic mechanical code reviewer CLI for sithavan-portfolio-next.
 * Zero external dependencies (Node.js + git + optional gh CLI).
 */
import { execFileSync } from "node:child_process";
import process from "node:process";
import {
  LEVEL_EMOJI,
  LEVEL_RANK,
  RULES_DOC,
  checkCommitHygiene,
  checkFileRules,
  classifyFile,
  toPosix,
} from "./review-rules.mjs";

function runGit(args, allowFail = false) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 20 * 1024 * 1024,
    }).trimEnd();
  } catch (err) {
    if (allowFail) return null;
    const stderr = err?.stderr?.toString()?.trim() || err.message;
    throw new Error(`git ${args.join(" ")} failed: ${stderr}`);
  }
}

function splitLines(out) {
  if (!out) return [];
  return out
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map(toPosix);
}

function printHelp() {
  console.log(`Usage: node scripts/review-code.mjs [options]

Options:
  (default)            Review staged + unstaged + untracked files vs HEAD
  --staged             Review staged changes only (pre-commit mode)
  --all                Review all tracked + untracked non-ignored files
  --base <ref>         Review diff from <ref> to --head (default HEAD)
  --head <ref>         Head ref for --base mode (default HEAD)
  --pr <number>        Review PR head vs base without changing working tree
  --fail-on <level>    Exit 1 when >= level: very-bad | high | medium | low | none (default: high)
  --json               Print structured JSON report
`);
}

function parseArgs(argv) {
  const opts = {
    mode: "working",
    base: null,
    head: "HEAD",
    pr: null,
    json: false,
    failOn: "high",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--staged") opts.mode = "staged";
    else if (arg === "--all") opts.mode = "all";
    else if (arg === "--json") opts.json = true;
    else if (arg === "--base") {
      opts.mode = "range";
      opts.base = argv[++i] ?? null;
    } else if (arg === "--head") opts.head = argv[++i] ?? "HEAD";
    else if (arg === "--pr") {
      opts.mode = "pr";
      opts.pr = argv[++i] ?? null;
    } else if (arg === "--fail-on") opts.failOn = (argv[++i] ?? "high").toLowerCase();
    else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  if (!(opts.failOn in LEVEL_RANK)) throw new Error(`Invalid --fail-on value: ${opts.failOn}`);
  if (opts.mode === "range" && !opts.base) throw new Error("--base requires a git ref");
  if (opts.mode === "pr" && !opts.pr) throw new Error("--pr requires a PR number");
  return opts;
}

function collectFiles(opts) {
  if (opts.mode === "all") {
    const tracked = splitLines(runGit(["ls-files"]));
    const untracked = splitLines(runGit(["ls-files", "--others", "--exclude-standard"]));
    return { files: Array.from(new Set([...tracked, ...untracked])).sort(), refForRead: null, rangeSpec: null };
  }

  if (opts.mode === "staged") {
    const staged = splitLines(runGit(["diff", "--cached", "--name-only", "--diff-filter=ACMR"]));
    return { files: staged, refForRead: ":staged", rangeSpec: null };
  }

  if (opts.mode === "range") {
    const base = opts.base;
    const head = opts.head || "HEAD";
    if (/^0+$/.test(base)) {
      return {
        files: splitLines(runGit(["ls-tree", "-r", "--name-only", head])),
        refForRead: head,
        rangeSpec: head,
      };
    }
    return {
      files: splitLines(runGit(["diff", "--name-only", "--diff-filter=ACMR", `${base}...${head}`])),
      refForRead: head,
      rangeSpec: `${base}..${head}`,
    };
  }

  if (opts.mode === "pr") {
    const prNumber = String(opts.pr);
    const prMeta = JSON.parse(
      execFileSync("gh", ["pr", "view", prNumber, "--json", "baseRefOid,headRefOid"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      })
    );
    const refName = `refs/review-code/pr-${prNumber}`;
    runGit(["fetch", "origin", `pull/${prNumber}/head:${refName}`]);
    return {
      files: splitLines(runGit(["diff", "--name-only", "--diff-filter=ACMR", `${prMeta.baseRefOid}...${refName}`])),
      refForRead: refName,
      rangeSpec: `${prMeta.baseRefOid}..${refName}`,
    };
  }

  const hasHead = runGit(["rev-parse", "--verify", "HEAD"], true) !== null;
  const trackedDiff = hasHead
    ? splitLines(runGit(["diff", "--name-only", "--diff-filter=ACMR", "HEAD"]))
    : splitLines(runGit(["diff", "--cached", "--name-only", "--diff-filter=ACMR"]));
  const untracked = splitLines(runGit(["ls-files", "--others", "--exclude-standard"]));
  return {
    files: Array.from(new Set([...trackedDiff, ...untracked])).sort(),
    refForRead: null,
    rangeSpec: hasHead ? "HEAD" : null,
  };
}

function summarize(findings) {
  const counts = { "very-bad": 0, high: 0, medium: 0, low: 0 };
  for (const item of findings) counts[item.level] = (counts[item.level] ?? 0) + 1;
  return counts;
}

function determineVerdict(counts) {
  if (counts["very-bad"] > 0 || counts.high > 0) return "Not ready";
  if (counts.medium > 0) return "Ready after fixes";
  return "Ready";
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const { files, refForRead, rangeSpec } = collectFiles(opts);

  const classifications = {};
  for (const f of files) {
    const cls = classifyFile(f);
    classifications[cls] = classifications[cls] || [];
    classifications[cls].push(f);
  }

  const findings = [];
  for (const f of files) checkFileRules(f, refForRead, findings, runGit);
  if (opts.mode === "range" || opts.mode === "pr") {
    checkCommitHygiene(rangeSpec, findings, runGit, splitLines);
  }

  const counts = summarize(findings);
  const verdict = determineVerdict(counts);
  const failThreshold = LEVEL_RANK[opts.failOn];
  const shouldFail = findings.some((item) => LEVEL_RANK[item.level] >= failThreshold);

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          mode: opts.mode,
          filesReviewed: files.length,
          classifications,
          counts,
          verdict,
          rulesDoc: RULES_DOC,
          findings,
        },
        null,
        2
      )
    );
  } else {
    console.log(
      `${LEVEL_EMOJI["very-bad"]} ${counts["very-bad"]} · ${LEVEL_EMOJI.high} ${counts.high} · ${LEVEL_EMOJI.medium} ${counts.medium} · ${LEVEL_EMOJI.low} ${counts.low}  |  Files: ${files.length}  |  Verdict: ${verdict}`
    );
    if (findings.length > 0) {
      console.log("");
      for (const f of findings) {
        console.log(`${LEVEL_EMOJI[f.level]} [${f.rule}] ${f.where} — ${f.problem}`);
        console.log(`   Fix: ${f.fix}`);
      }
    }
  }

  process.exit(shouldFail ? 1 : 0);
}

try {
  main();
} catch (err) {
  console.error(`review-code error: ${err.message}`);
  process.exit(2);
}
