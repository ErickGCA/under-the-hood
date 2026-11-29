---
name: capture-screenshots
description: Capture clean, reproducible high-resolution screenshots of Under the Hood views using Playwright for READMEs and documentation.
---

# Screenshot Capture Workflow (`food-recsys-lab`)

Use this skill to generate crisp, consistent screenshots for `README.md` and track documentation without manual cropping.

## Standard Viewport & Output

- **Viewport:** `1440x900`, `deviceScaleFactor: 2` (Retina sharpness).
- **Output directory:** `docs/assets/` (PNG, optimized and clean).
- **Locale:** Capture `en` by default (optionally `pt-BR` for `README.pt-BR.md`).

## Views to Capture

1. `docs/assets/funnel-playground.png`: Funnel Playground tab with an item selected in the Master-Detail ranking table so the attribution panel and pipeline bar are both visible.
2. `docs/assets/embeddings-time-machine.png`: 2D Embedding Space tab showing clustered cuisines and epoch metrics.
3. `docs/assets/logq-ab-lab.png`: LogQ A/B Lab comparing LogQ ON vs OFF side-by-side.
4. `docs/assets/learning-tracks.png`: Guided Learning Tracks tab showing structured lessons.

## Execution

1. Confirm `http://localhost:8000/health` and `http://localhost:5173` are live.
2. Run a deterministic Playwright script that waits for `networkidle`, clicks each tab, waits for chart/table hydration, and saves each PNG to `docs/assets/`.
3. Visually inspect the generated PNGs before committing and replacing the `<!-- TODO: screenshot -->` placeholders in `README.md`.
