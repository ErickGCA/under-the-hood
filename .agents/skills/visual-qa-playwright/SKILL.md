---
name: visual-qa-playwright
description: Run automated visual and functional QA against the live Under the Hood frontend and backend using Playwright.
---

# Visual & Functional QA with Playwright (`food-recsys-lab`)

Use this skill after major UI changes or backend API updates to verify the running application end-to-end in a real Chromium browser.

## Prerequisites

- Backend running at `http://localhost:8000` (`GET /health` returns `200`).
- Frontend dev server running at `http://localhost:5173`.
- Playwright available via `npx playwright` or a local Node script.

## QA Checklist

1. **Console & Network Cleanliness:** Load `http://localhost:5173` and assert zero `console.error`, zero uncaught `pageerror`, and zero HTTP `4xx`/`5xx` responses across all four tabs.
2. **Bilingual Toggle (`EN` / `PT-BR`):** Switch locale and verify header, navigation tabs, glossary popovers, and lesson cards update cleanly with no missing keys or overflow.
3. **Funnel Playground & Live Order Loop:**
   - Select a user, inspect Stage-1 vs Stage-2 ranking table and attribution panel.
   - Adjust `diversity_lambda` and verify rankings update.
   - Evict cache (`DELETE /cache/users/{id}`) and verify `MISS` -> `HIT` transition.
   - Submit an order (`POST /orders`) and verify the user's `avg_ticket` updates live in the selector.
4. **2D Embedding Space & Time Machine:** Scrub epochs `0 -> 12` and switch to Live mode with the user vector overlay.
5. **LogQ A/B Lab & Learning Tracks:** Verify side-by-side LogQ metrics render and lesson progress persists across reload.
6. **Responsive Check:** Verify both desktop (`1440x900`) and narrow viewport (`390x844`) have no horizontal page overflow.
