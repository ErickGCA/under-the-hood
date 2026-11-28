# Internationalization (i18n) & UX Rules

## Mandatory Bilingual Support (`en` + `pt-BR`)

1. **Zero hardcoded UI strings**: Every visible heading, button label, tooltip, badge, empty state, error message, and educational explanation MUST come from `useTranslation()`.
2. **Compile-time key parity**: `src/i18n/en.ts` is the canonical schema (`export type Translations = typeof en`). `src/i18n/pt-BR.ts` MUST be typed against `Translations` so missing or misspelled keys fail `npm run typecheck`.
3. **Persistence & Toggle**:
   - The active language (`en` or `pt-BR`) is persisted in `localStorage` under `food-recsys-lab.locale`.
   - A visible language switcher (`EN | PT-BR`) is always accessible in the top header.
   - Changing the language updates all visible labels immediately without reloading the page.
4. **Interpolation**: Use lightweight `{{param}}` interpolation in `t(key, params)` for dynamic values (e.g., `Top {{k}}`, `Epoch {{epoch}}`).

## Visual & UX Standards

- **Dark-mode analytical lab aesthetic** (slate-950 canvas, slate-900 cards, crisp borders, high-contrast emerald/amber/violet/cyan accents for RecSys stages).
- **Graceful API states**: Every data-driven panel MUST handle loading, empty, and error states (e.g., when the FastAPI backend is offline, display a clear localized banner with the command to start it).
- **Accessibility**: Interactive controls (`button`, `select`, `input[type="range"]`) MUST have visible labels or `aria-label` attributes so both users and Testing Library queries can locate them reliably.
