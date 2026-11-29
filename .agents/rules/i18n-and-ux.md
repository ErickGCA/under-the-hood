# Internationalization (i18n) & Editorial UX Rules

## Mandatory Bilingual Support (`en` + `pt-BR`)

1. **Zero hardcoded UI strings**: Every visible heading, button label, tooltip, glossary definition, badge, empty state, and error message MUST come from `useTranslation()`.
2. **Compile-time key parity**: `src/i18n/en.ts` is the canonical schema (`export type Translations = typeof en`). `src/i18n/pt-BR.ts` MUST be typed against `Translations` so missing or misspelled keys fail `npm run typecheck`.
3. **Persistence & Toggle**:
   - The active language (`en` or `pt-BR`) is persisted in `localStorage` under `food-recsys-lab.locale`.
   - A clean language switcher (`EN / PT-BR`) is always accessible in the top header.

## Visual System: Precision Light (Distill.pub / Stripe Docs)

Avoid generic "AI-generated" UI tropes (dark neon rainbows, gradients, glowing rings, decorative icon boxes, oversized rounded cards).

1. **Color Discipline (90% Monochrome + 1 Functional Accent)**:
   - Canvas: `#FAFAFA` (`bg-neutral-50`); Surfaces: `#FFFFFF` (`bg-white`); Borders: 1px hairline `border-neutral-200`.
   - Ink hierarchy: `text-neutral-950` (primary), `text-neutral-600` (secondary), `text-neutral-500` (metadata).
   - Single interactive accent: Editorial Cobalt (`blue-700` / `blue-600`).
   - Reserve green/red/amber strictly for semantic states (positive/negative delta, cache hit/miss, online/offline).
2. **Typography**:
   - Body & headings: `IBM Plex Sans` with tight tracking (`tracking-tight`) on headings.
   - Numeric data, latencies, scores, IDs, and epochs: `IBM Plex Mono` with `tabular-nums`.
3. **Icon Restraint**:
   - Never add decorative icons next to section titles, headers, or KPI cards.
   - Use icons strictly for functional UI controls (play/pause, expand/collapse, retry, add).
4. **Progressive Disclosure & Interactive Learning**:
   - Wrap technical RecSys terms (`Two-Tower`, `FAISS`, `Stage-2 MLP`, `MMR`, `LogQ`, `Recall@K`, `NDCG@K`, `PCA 2D`, `Redis Cache`, `Cross-Features`) in `<GlossaryTerm />` so users can hover or focus to read plain-language intuition and experiment cues.
   - Prefer compact, high-density tables and master-detail inspectors over repetitive floating card grids.
5. **Reusable UI Primitives (`src/shared/components/`)**:
   - Always compose screens from shared primitives: `Panel`, `Button`, `StatusNotice`, `SegmentedControl`, `ProgressBar`, and `GlossaryTerm`. Never duplicate container borders, button variants, or loading/error banners inline.
6. **Copy Hygiene**:
   - Never use em-dashes (`—`) or en-dashes (`–`) anywhere in UI copy, glossary definitions, or placeholders. Use standard punctuation (`:`, `;`, `·`, `to`/`às`, or `N/A`).
