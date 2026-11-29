---
name: cold-review
description: Run an independent cold code review of a frontend branch diff using a read-only subagent with no prior implementation context.
---

# Cold Review Workflow (`food-recsys-lab`)

Use this skill before merging or pushing UI features or refactors to catch architectural, i18n, accessibility, or testing gaps.

## Steps

1. Inspect the diff against `main`:
   ```bash
   git diff main...HEAD --stat
   git diff main...HEAD
   ```
2. Invoke a read-only `research` subagent with ONLY the diff, `AGENTS.md`, and `.agents/rules/*.md`.
3. Ask the reviewer to audit strictly for:
   - **Layer boundaries:** `app` -> `features` -> `api` / `i18n` / `shared`; no raw `fetch()` inside components.
   - **Bilingual parity:** Zero hardcoded user-facing strings in JSX; `src/i18n/en.ts` and `src/i18n/pt-BR.ts` keys match 100%; zero em-dashes (`—`) or en-dashes (`–`).
   - **Strict TypeScript:** Zero `any`, DTOs aligned with `food-recsys`.
   - **Test quality:** Behavior-driven assertions via Testing Library; every `feat`/`fix` has a matching `*.test.{ts,tsx}`.
4. Resolve all blocking findings and re-run `npm run lint && npm run format:check && npm run typecheck && npm run test:coverage && npm run build`.
