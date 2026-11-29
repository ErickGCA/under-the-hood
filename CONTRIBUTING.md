# Contributing to Under the Hood (`food-recsys-lab`)

Thank you for your interest in contributing to **Under the Hood**, the open-source interactive learning lab hub.

## Development Setup

1. Install Node.js 22+ and `npm`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install the repository Git hooks once per clone:
   ```bash
   bash scripts/install-hooks.sh
   ```
4. Copy `.env.example` to `.env` and start the dev server:
   ```bash
   cp .env.example .env
   npm run dev
   ```

## Definition of Done

Every pull request must satisfy all applicable items:

- A `fix` includes a regression test that fails before the fix and passes after it (enforced by `scripts/check-test-presence.mjs`).
- A `feat` includes tests covering its `Given / When / Then` acceptance criteria (enforced by `scripts/check-test-presence.mjs`).
- Strict TypeScript (`no any`) and feature-based module boundaries (`app` -> `features` -> `api` / `i18n` / `shared`) are preserved.
- Bilingual copy (`src/i18n/en.ts` and `src/i18n/pt-BR.ts`) is complete and in sync for every user-facing string.
- Commits follow Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `test`, `perf`, `chore`, `ci`, `build`).
- All quality gates pass locally and in CI.

## Quality Gates

Run all gates before opening a pull request:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test:coverage
npm run build
```

## Proposing Changes

- For bugs, open a **Bug Report** issue with reproduction steps and browser/console details.
- For new guided lessons, visualizations, or learning tracks, open a **Lesson Proposal** issue before writing code.
