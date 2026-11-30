# Frontend Architecture Rules

This project uses a **Feature-Based Modular Architecture** inspired by Clean Architecture and Bulletproof React.

## Directory Layout & Layer Responsibilities

```text
src/
├── app/          # Composition root: providers (QueryClient, I18n), layout shell, navigation
├── api/          # HTTP client & TypeScript DTOs mirroring FastAPI schemas
├── i18n/         # Bilingual translation dictionaries (en, pt-BR) and typed useTranslation hook
├── features/     # Self-contained vertical slices (intro, playground, embeddings, logq-lab, lessons)
│   └── <name>/
│       ├── components/   # Presentational and container components for this feature
│       ├── hooks/        # TanStack Query hooks and local feature state
│       └── utils/        # Pure helper functions (easily unit-tested)
├── shared/       # Cross-feature UI primitives, color palettes, number/latency formatters
└── test/         # Test setup and reusable test helpers (custom render with providers)
```

## Dependency Direction Rules

1. **`app/`** may import from `features/`, `api/`, `i18n/`, and `shared/`.
2. **`features/<name>/`** may import from `api/`, `i18n/`, `shared/`, and its own internal files. Avoid cross-feature imports; if something is needed by two features, promote it to `shared/` or compose it in `app/`.
3. **`api/`**, **`i18n/`**, and **`shared/`** MUST NEVER import from `features/` or `app/`.
4. **No raw `fetch()` in components**: All HTTP requests go through `src/api/recsysClient.ts` and are consumed via TanStack Query hooks (`useQuery` / `useMutation`).
5. **Pure logic separated from JSX**: Math, formatting, coordinate projection, and color mapping belong in pure `.ts` functions so they can be unit-tested without DOM rendering.

## State Management Rules

- **Server state** (users, funnel inspection, embeddings, epochs, LogQ A/B, orders, cache eviction) MUST be managed by **TanStack Query** (`@tanstack/react-query`), never duplicated manually into `useEffect` + `useState`.
- **UI state** (active tab, selected user/hour/day/diversity slider, expanded card, hovered point, active epoch) lives in React state (`useState`) lifted only as high as needed.
- **Global app preferences** (active locale `en | pt-BR`) live in React Context (`src/i18n/`).
