---
name: docs-sync
description: Synchronize README.md, docs/roadmap.md, docs/architecture.md, and docs/track-contract.md after hub or track changes.
---

# Documentation Sync Workflow (`food-recsys-lab`)

Run this skill whenever routes, tracks, UI primitives, or backend contract fields change.

## Checklist

1. **Hub README:** Verify `README.md` accurately lists all tracks, links to `docs/roadmap.md`, `docs/adr/001-hub-and-track-repositories.md`, `docs/track-contract.md`, and the backend `docs/design.md`.
2. **Architecture & Contract:** Update `docs/architecture.md` when adding new shared primitives or features; update `docs/track-contract.md` when API DTOs evolve.
3. **Formatting:** Run `npm run format:check` to ensure all Markdown files match Prettier style.
4. **Style Hygiene:** Keep all docs in English and avoid em-dashes (`—`) or en-dashes (`–`).
