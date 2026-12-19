<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## `*reviewcode` Command & Memory Rule

Whenever the user writes `*reviewcode` (with optional scope such as `staged`, `all`, `last`, `PR <n>`, or `<branch>`):

1. Read and follow `.agents/skills/review-code/SKILL.md`.
2. Run mechanical & static checks (read-only):
   - `node scripts/review-code.mjs --json` (or `--all --json` if the working tree has no changes or the user asks for a full check; `--staged --json`, `--pr <n> --json`, or `--base <ref> --json` when requested).
   - `npm run lint`
   - `npm run typecheck` (runs `next typegen && tsc --noEmit`)
3. Read the changed/relevant files and perform the full senior-developer judgment review (correctness, Next.js 16 App Router patterns, React 19 hydration safety, Three.js performance, security, accessibility, duplication, TypeScript strictness, formatting).
4. Output the structured Review-Code report (`Summary`, `Findings table`, `Checks`, `Verdict`). **Report only** — do not edit, stage, commit, or push code unless the user explicitly asks to fix the issues.

## Senior Developer Standards (`sithavan-portfolio-next`)

- **Next.js 16 & React 19:** Keep pages/layouts as Server Components; push `"use client"` to interactive leaves. Never read `window`/`document`/`localStorage` during SSR render. Use `next/image` and `next/link`.
- **TypeScript & Code Quality:** `strict: true`, zero `any`, clean prop types, small single-purpose functions/components, early returns, no duplicated logic, no `console.log` or `debugger` left behind.
- **Three.js / R3F:** Isolate `<Canvas>` in `"use client"` components wrapped in `<Suspense>`, and avoid allocating geometries/materials/vectors inside `useFrame`.
- **Styling & A11y:** Tailwind CSS v4 utilities, responsive mobile + desktop layout, semantic HTML, `alt` text, keyboard-accessible controls, `rel="noopener noreferrer"` on `target="_blank"` links.
- **Local Dev & Tooling:** `npm` only (`package-lock.json`); keep `dev` and `start` configured on port `4000`; keep `npm run lint` and `npx tsc --noEmit` passing cleanly.

