# Food RecSys Lab: Frontend Architecture

## Overview

`food-recsys-lab` is the TypeScript + React single-page hub for **Under the Hood**, starting with the interactive **Recommendation Systems** track backed by [`ErickGCA/food-recsys`](https://github.com/ErickGCA/food-recsys).

## Hub and Tracks

This repository is structured to evolve into a multi-track learning hub where each topic (Recommendation Systems today, Distributed Systems next) lives as a feature module sharing the design system primitives, bilingual i18n (`en` and `pt-BR`), and interactive glossary, while each track backend remains a standalone repository.

See [ADR 001: One Hub Frontend, One Backend Repository per Track](adr/001-hub-and-track-repositories.md) and the [Roadmap](roadmap.md) for the full decision and phased plan.

## Architectural Style: Feature-Based Modular React

For backend engineers coming from Clean / Hexagonal Architecture (e.g., Java/Spring), the mapping is straightforward:

| Backend (Clean / Spring)               | Frontend (`food-recsys-lab`) | Responsibility                                                                                                                                |
| :------------------------------------- | :--------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| `@SpringBootApplication` / DI Config   | `src/app/`                   | Composition root (`QueryClientProvider`, `I18nProvider`, `AppShell`)                                                                          |
| HTTP Clients / Feign / DTOs            | `src/api/`                   | Typed DTOs (`types.ts`) and `recsysClient.ts` fetch adapter                                                                                   |
| `messages.properties` / LocaleResolver | `src/i18n/`                  | Typed bilingual dictionaries (`en.ts`, `pt-BR.ts`, `glossary.ts`) + `useTranslation()`                                                        |
| Bounded Contexts / Modules             | `src/features/*`             | Vertical slices: `playground`, `embeddings`, `logq-lab`, `lessons`                                                                            |
| Shared Kernel / Common Utils           | `src/shared/`                | Reusable UI primitives (`Panel`, `Button`, `StatusNotice`, `SegmentedControl`, `ProgressBar`, `GlossaryTerm`), color palettes, and formatters |

## Data Flow

```mermaid
flowchart LR
    UI["Feature Components (JSX)"] --> Hooks["TanStack Query Hooks"]
    Hooks --> Client["src/api/recsysClient.ts"]
    Client --> API["FastAPI Backend (food-recsys)"]
    UI --> I18n["src/i18n (en / pt-BR)"]
    UI --> Shared["src/shared (UI & Formatters)"]
```

## Delivered Milestones

1. **Scaffold & Foundation**: Vite + React + TS strict + Tailwind v4 + TanStack Query + Vitest + bilingual i18n (`en` / `pt-BR`) + typed API client + AI-First Harness.
2. **v1 (Live RecSys Lab)**: Precision Light editorial UI, interactive Radix HoverCard glossary, Funnel X-Ray master-detail table + Quick Experiments, 2D PCA Embedding Space + Training Time Machine, and LogQ Popularity Bias A/B Lab.
3. **v2 (Guided Learning Tracks)**: 4 interactive hands-on tracks with persistent checklist progress, deep links to live lab tabs, and instant-feedback concept checks.
