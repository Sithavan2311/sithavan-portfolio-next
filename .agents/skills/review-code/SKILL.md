---
name: review-code
description: >-
  Review code changes or the full codebase using the sithavan-portfolio-next
  Review-Code method (mechanical checks + senior-developer judgment review).
  Activate whenever the user invokes *reviewcode or asks for a code review,
  pre-commit check, or PR review.
---

# Review-Code — `sithavan-portfolio-next`

One review for every change. Two halves:

- **Mechanical:** `scripts/review-code.mjs` — deterministic, zero-deps (`node` + `git` + optional `gh` CLI). Classifies changed files, enforces project rules, and outputs severity counts + JSON.
- **Judgment:** this skill — what a script cannot judge: correctness, SSR/hydration safety, Next.js 16 App Router conventions, React 19 patterns, Three.js performance, accessibility, security, duplication, and test quality.

| Where | What runs | Blocks |
|---|---|---|
| `*reviewcode` (before commit or full audit) | this skill + `node scripts/review-code.mjs --json` | nothing; reports issues and fixes |
| `git commit` | `.githooks/pre-commit` → `node scripts/review-code.mjs --staged` | commit on High and above |
| PR opened / updated / push to `master` or `main` | `.github/workflows/review-code.yml` | failing check |

## Ground Rules

- **Report only.** Do not stage, unstage, commit, push, or edit app code/tests unless the user explicitly asks to fix the reported issues.
- **Do not start servers or run production builds** during a review. Use read-only checks (`review-code.mjs`, `npm run lint`, `npx tsc --noEmit`). Run E2E/API suites only against an already-running local server (`http://localhost:4000`).
- **Never print secret values.** Report `file:line` and rule ID only.
- **Do not checkout another branch over working tree changes.** Read other refs with `git show <ref>:<path>`.

---

## 1. Pick the Target

| Request | Command | Reviews |
|---|---|---|
| `*reviewcode` (default when uncommitted changes exist) | `node scripts/review-code.mjs --json` | staged + unstaged + untracked vs `HEAD` |
| `*reviewcode` on a clean working tree or `*reviewcode all` | `node scripts/review-code.mjs --all --json` | entire tracked + untracked codebase |
| `*reviewcode staged` | `node scripts/review-code.mjs --staged --json` | exactly what `git commit` records |
| `*reviewcode PR <n>` | `node scripts/review-code.mjs --pr <n> --json` | PR head vs base in `refs/review-code/pr-<n>` |
| `*reviewcode <branch>` | `git fetch origin <branch>` then `node scripts/review-code.mjs --base origin/master --head origin/<branch> --json` | branch vs `master` |
| `*reviewcode last` | `node scripts/review-code.mjs --base HEAD~1 --json` | last commit |

For PRs, also run `gh pr view <n> --json title,body,commits,author` and verify that PR claims match the actual diff.

---

## 2. Classify the Change

Confirm the script's classification by reading the diff/files, then apply the matching checklists:

| Category | Paths | Checklists |
|---|---|---|
| `app-code` | `app/**/*.ts`, `app/**/*.tsx`, `components/**/*.ts`, `components/**/*.tsx` | §4 General, §5 Next.js/React/Three.js |
| `styles-and-assets` | `app/globals.css`, `public/**` | §4 General, §5.4 Styling & Assets |
| `test` | `tests/**`, `*.test.ts`, `*.test.tsx`, `*.spec.ts`, `*.spec.tsx`, `playwright.config.*` | §4 General, §6 Tests |
| `ci-and-tooling` | `.github/**`, `.githooks/**`, `scripts/**`, `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` | §4 General, §7 Config/CI/Tooling |
| `skills-and-rules` | `.agents/**`, `.claude/**`, `AGENTS.md`, `CLAUDE.md` | §7 Config/CI/Tooling |
| `docs` | `*.md`, `*.txt`, `docs/**` | §4 accuracy only |

---

## 3. Severity Levels

Every finding gets exactly one level. When unsure between two levels, pick the higher one.

| Level | Marker | Meaning | Examples | Blocks |
|---|---|---|---|---|
| **Very bad** | 🤦 | Hygiene failure or immediate exposure | Conflict markers (`GEN1`), careless merge (`GEN21`), committed secret/token/private key (`SEC1`), `.env`/build output (`.next/`, `out/`)/binary committed (`GEN3`), `debugger` (`GEN4`), unparsable/syntax-broken file | **Yes** |
| **High** | 🔴 | Bug, security risk, SSR crash, or broken rule | Very large file (`GEN2`), foreign lockfile (`GEN5`), `dangerouslySetInnerHTML`/`eval` (`SEC2`), API route without auth/validation (`GEN15`), `window`/`document` accessed unsafely during SSR, client-only hook/Three.js without `"use client"`, `<img>` instead of `next/image` on raster assets, broken accessibility (missing `alt`, clickable `<div>` without keyboard/button semantics), `.only` / `waitForTimeout` in tests (`GEN19`, `PW1`), prod URLs in tests (`PW2`), weakened gates | **Yes** |
| **Medium** | 🟠 | Fragile, incomplete, or maintainability gap | `console.log` in app code (`GEN9`), missing `rel="noopener noreferrer"` on `target="_blank"` (`GEN16`), missing `<Suspense>`/fallback around async or 3D `<Canvas>`, hydration mismatch (`new Date()`/`Math.random()` in render), duplicated component data/logic, missing loading/error/empty states, placeholder commit author (`GEN22`), serial or flaky tests | **Fix before merge** |
| **Low** | 🟡 | Polish and strict typing | Explicit `any` (`GEN11`), `TODO`/`FIXME` without issue ref (`GEN10`), unused imports/variables, minor naming or formatting drift | No |

Script levels stand unless context makes them worse (e.g. Medium → High on auth, secrets, or crashing routes). Never downgrade Very bad.

**Careless merges (`GEN21`):** If a merge commit left conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) in the tree, report a dedicated notice naming the merge hash, author, merged branch, and every `file:line`.

---

## 4. General Review (Every Change)

- **Correctness:** Trace the primary user flow plus edge cases (empty state, null/undefined, mobile viewport, slow network, WebGL unavailable, SSR vs hydration).
- **Hygiene (Very bad):** No conflict markers, secrets, `.env` files, build outputs (`.next/`, `out/`), binaries, `debugger`, or commented-out dead blocks.
- **Scope:** Changes stay focused on the task; no unrelated reformatting of untouched files.
- **Error handling:** Guard clauses with early returns; user-visible error/fallback states; no silent empty `catch {}`.
- **Security:** Never expose secrets in `NEXT_PUBLIC_*` or client components; validate all external/form/route inputs; sanitize or avoid raw HTML injection; use `rel="noopener noreferrer"` on external `target="_blank"` links.
- **Duplication:** Extract shared helpers, constants, or reusable components rather than copy-pasting JSX or logic.
- **Naming & TypeScript:** `strict: true` compliance, no `any`, explicit prop interfaces/types, descriptive names, `const` objects/unions over enums.

---

## 5. Development Code (`sithavan-portfolio-next`)

### 5.1 Next.js 16 App Router (`app/`)

- Check `node_modules/next/dist/docs/` before relying on Next.js APIs; treat `params`, `searchParams`, `cookies()`, and `headers()` as async where required by Next 16.
- Keep pages and layouts as **Server Components** by default; push `"use client"` down to leaf interactive components.
- Export proper `metadata` / `generateMetadata` on routes for SEO/OpenGraph consistency.
- Use `next/link` (`<Link>`) for internal navigation and `next/image` (`<Image>`) for raster images in `public/images/`.
- If adding Route Handlers (`app/api/**/route.ts`), validate payloads strictly, enforce auth where needed, and return explicit HTTP status codes (`400`, `401`, `403`, `404`, `500`).

### 5.2 React 19 & Hydration Safety (`components/`)

- Never access `window`, `document`, `navigator`, or `localStorage` during render; guard inside `useEffect` or event handlers.
- Avoid hydration mismatches: do not render unseeded `Math.random()` or timezone-sensitive `new Date()` strings directly in SSR markup without client mount synchronization or stable values.
- Clean up side effects in `useEffect` (event listeners, `requestAnimationFrame`, timers, observers).
- Keep components concise and single-purpose with shallow nesting.

### 5.3 Three.js / React Three Fiber (`AIAvatar.tsx`, `ThreeDBackground.tsx`)

- Keep `@react-three/fiber` / `@react-three/drei` strictly inside `"use client"` components and wrap `<Canvas>` in `<Suspense>` with a lightweight fallback.
- Never allocate new `THREE.Vector3`, `THREE.Color`, geometries, or materials inside `useFrame` on every tick; reuse refs or `useMemo`.
- Keep vertex/particle counts and shadows bounded so mobile devices stay responsive.

### 5.4 Styling, Accessibility & Formatting

- Tailwind CSS v4 (`@import "tailwindcss";`, `@theme inline` in `app/globals.css`); avoid redundant custom CSS when Tailwind utilities express it cleanly.
- Maintain the portfolio's dark/red/zinc visual system (`#050505` background, `#ef4444` accent, crisp contrast).
- Accessibility: semantic landmarks (`<main>`, `<nav>`, `<section>`, `<footer>`), meaningful `alt` text on images, native `<button>`/`<a>` for actions (never clickable `<div>` without keyboard support), visible focus indicators, and `aria-label` on icon-only controls.
- Formatting: double quotes, semicolons, 2-space indentation, clean imports (`@/` alias for cross-folder imports, relative `./` within `components/`), ESLint and `tsc --noEmit` passing with zero errors.

---

## 6. Test Code (When Present under `tests/`)

- **Layout:** `tests/api/` (Postman v2.1 JSON collections + `env/*.example.json`), `tests/e2e/` (`setup/`, `fixtures/`, `helpers/`, `data/`, `<feature>/<flow>.spec.ts`), `tests/unit/` (`*.test.ts`).
- **Environments:** Use `E2E_BASE_URL` (default `http://localhost:4000` for local dev) or `{{baseUrl}}`; never hardcode production hosts or credentials.
- **Playwright:** No `waitForTimeout`, no `.only`, no `skip`/`fixme` without an issue reference; prefer `getByRole`, `getByLabel`, `getByText`, `getByTestId` over brittle CSS/XPath selectors; keep tests independent.
- **Unit tests:** `node:test` or project runner; no `.only`; no real network or production DB calls.

---

## 7. Config / CI / Tooling / Skills

- GitHub workflows: least-privilege `permissions`, pinned action versions, no echoed secrets, no unrequested auto-deploys.
- `package.json`: `npm` only (`package-lock.json`); pinned/justified dependencies; keep `"dev"` and `"start"` on port `4000` unless changed by the user.
- Never weaken gates (`--no-verify`, raising `--fail-on` to skip `high`, deleting rules).
- Keep `AGENTS.md` Next.js managed block (`<!-- BEGIN:nextjs-agent-rules -->` ... `<!-- END:nextjs-agent-rules -->`) intact.

---

## 8. Checks to Run

Run these read-only checks during `*reviewcode`:

```bash
node scripts/review-code.mjs --json
npm run lint
npm run typecheck
```

*(When working tree is clean and auditing the full codebase, run `node scripts/review-code.mjs --all --json`.)*

---

## 9. Report Format

Always present findings in this exact structure:

1. **Careless-merge notice** (only if `GEN21` triggered): commit hash, author, merged branch, and every `file:line`.
2. **Very-bad / secret warning** (only if `SEC1` or other Very bad triggered): file + line (never the secret value) and rotation warning.
3. **Summary:** `🤦 <count> · 🔴 <count> · 🟠 <count> · 🟡 <count>` + Verdict
4. **Findings table:**

   | Level | Where | Problem | Fix | Rule |
   |---|---|---|---|---|

5. **Checks:** exact results of `scripts/review-code.mjs`, `npm run lint`, `npx tsc --noEmit` (and any test suite run).
6. **Verdict:** `Ready` / `Ready after fixes` / `Not ready`
