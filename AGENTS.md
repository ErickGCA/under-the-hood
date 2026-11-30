# Under the Hood: Frontend Agent Engineering Harness

## Definition of Done

A task is **NOT complete** until every applicable item holds:

- [ ] A `fix` includes a regression test that fails before the fix and passes after it (enforced by `scripts/check-test-presence.mjs`).
- [ ] A `feat` includes tests covering its acceptance criteria (enforced by `scripts/check-test-presence.mjs`).
- [ ] All quality gates pass locally and in CI (`.github/workflows/ci.yml`).
- [ ] The final task report quotes the evidence: test name, failing output before, and passing output after.

---

This repository is the **Under the Hood** hub frontend. Its first track is the interactive **Recommendation Systems** lab for the [`food-recsys`](https://github.com/ErickGCA/food-recsys) Two-Tower + FAISS + Stage-2 Ranker backend.

All code, docstrings, comments, tests, commit messages, and documentation MUST be written in **English**. The **only** non-English content allowed in the repository is the Brazilian Portuguese UI translation dictionary (`src/i18n/pt-BR.ts`) and localized Brazilian Portuguese entries in `src/i18n/glossary.ts` and `src/features/lessons/data/tracks.ts`.

## Core Engineering Principles

1. **Feature-Based Modular Architecture**: Respect strict layer boundaries (`app` -> `features` -> `api` / `i18n` / `shared`). Components never call `fetch()` directly. See `.agents/rules/frontend-architecture.md`.
2. **Mandatory Bilingual i18n (`en` + `pt-BR`)**: Never hardcode user-facing copy inside JSX/TSX components. Every UI label, tooltip, error state, and lesson string MUST live in `src/i18n/en.ts` and `src/i18n/pt-BR.ts` with compile-time key parity. See `.agents/rules/i18n-and-ux.md`.
3. **Strict TypeScript & API Contracts**: Keep `src/api/types.ts` strictly aligned with the FastAPI Pydantic DTOs in `food-recsys`. Never use `any`. See `.agents/rules/api-contracts.md`.
4. **TDD + Acceptance Criteria (AC)**: Write `Given / When / Then` acceptance criteria before building a feature, and test user-visible behavior with Vitest + React Testing Library. Enforced by `scripts/check-test-presence.mjs` and Vitest coverage thresholds. See `.agents/rules/testing-tdd.md`.
5. **Didactic Clarity**: Every visualization (Funnel X-Ray, 2D Embedding Canvas, Time Machine, LogQ A/B) should make RecSys internals intuitive, transparent, and inspectable.

## Toolchain, Hooks & Quality Gates

We use **`npm`** with Node 22+, Vite, React 19, TypeScript (`strict: true`), Tailwind CSS v4, TanStack Query, Vitest, ESLint, and Prettier.

Install repository Git hooks once per clone:

```bash
bash scripts/install-hooks.sh
```

Required quality gates (enforced by hooks and `.github/workflows/ci.yml`):

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test:coverage
npm run build
```

## Git Commit Convention

- Write short, atomic, objective commit messages in **English** using Conventional Commits (enforced by `scripts/check-commit-msg.mjs`, e.g., `feat(playground): add visual funnel x-ray pipeline bar`).
