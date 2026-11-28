# Food RecSys Lab — Frontend Architecture

## Overview

`food-recsys-lab` is a TypeScript + React single-page application designed as an interactive **RecSys Learning Lab & Live Inspector** for the [`food-recsys`](https://github.com/ErickGCA/food-recsys) backend.

## Architectural Style: Feature-Based Modular React

For backend engineers coming from Clean / Hexagonal Architecture (e.g., Java/Spring), the mapping is straightforward:

| Backend (Clean / Spring) | Frontend (`food-recsys-lab`) | Responsibility |
| :--- | :--- | :--- |
| `@SpringBootApplication` / DI Config | `src/app/` | Composition root (`QueryClientProvider`, `I18nProvider`, `AppShell`) |
| HTTP Clients / Feign / DTOs | `src/api/` | Typed DTOs (`types.ts`) and `recsysClient.ts` fetch adapter |
| `messages.properties` / LocaleResolver | `src/i18n/` | Typed bilingual dictionaries (`en.ts`, `pt-BR.ts`) + `useTranslation()` |
| Bounded Contexts / Modules | `src/features/*` | Vertical slices: `playground`, `embeddings`, `logq-lab`, `lessons` |
| Shared Kernel / Common Utils | `src/shared/` | Reusable UI primitives, color palettes, number/latency formatters |

## Data Flow

```mermaid
flowchart LR
    UI["Feature Components (JSX)"] --> Hooks["TanStack Query Hooks"]
    Hooks --> Client["src/api/recsysClient.ts"]
    Client --> API["FastAPI Backend (food-recsys)"]
    UI --> I18n["src/i18n (en / pt-BR)"]
    UI --> Shared["src/shared (UI & Formatters)"]
```

## Planned Milestones

1. **Scaffold & Foundation**: Vite + React + TS strict + Tailwind v4 + TanStack Query + Vitest + i18n (`en` / `pt-BR`) + typed API client + AI-First Harness.
2. **v1 — Live RecSys Lab**:
   - Interactive Controls Bar (user, hour, day, top-K, diversity lambda, max per category)
   - Visual 5-Stage Funnel X-Ray & Latency Breakdown + Redis Cache Hit/Miss & Eviction
   - Top-K Recommendation Cards with Stage-1 -> Stage-2 Rank Delta, 6-Feature Attribution Drawer, and Live `+ Order` simulation
   - 2D Embedding Canvas with live `YOU` vector + Training Time Machine (`Epoch 0 -> 12`)
   - LogQ Popularity Bias A/B Comparison Lab
3. **v2 — Guided Learning Tracks**: 4 interactive hands-on lessons embedded in the lab.
