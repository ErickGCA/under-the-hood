# ADR 001: One Hub Frontend, One Backend Repository per Track

- **Status**: Accepted
- **Date**: 2026-11-29

## Context

**Under the Hood** is growing from a single Recommendation Systems playground into a multi-track, open-source learning lab covering topics such as Recommendation Systems, Distributed Systems, and other AI engineering domains.

Different tracks will naturally use different backend stacks (Python and PyTorch today; likely Java and Kafka for Distributed Systems). Learners need one unified entry point with a consistent interactive experience, while each track backend must remain a clean, standalone engineering project that can be cloned, studied, and run independently.

## Decision

1. **One hub frontend repository**: This repository serves as the unified frontend hub. Each learning track is implemented as a modular feature inside the hub, sharing the design system primitives, bilingual i18n (`en` and `pt-BR`), and interactive glossary.
2. **One backend repository per track**: Each track backend lives in its own dedicated repository and exposes an HTTP API (for example, [`ErickGCA/food-recsys`](https://github.com/ErickGCA/food-recsys) for Recommendation Systems).
3. **Common track contract**: Every track backend implements a small, shared HTTP contract (drafted in [docs/track-contract.md](../track-contract.md)) so the hub can discover, connect to, and inspect all tracks uniformly.
4. **Track template repository**: A dedicated template repository will carry the shared engineering harness and quality gates for bootstrapping new tracks.
5. **Single GitHub organization**: All repositories will be grouped under one GitHub organization once the project name is finalized.

## Alternatives Considered

- **Monorepo containing all tracks and the frontend**: Enables atomic cross-cutting commits and a single repository link, but mixes heterogeneous toolchains in one CI pipeline, makes clones heavier, and reduces the visibility of each track backend as a standalone reference project.
- **One separate frontend per track**: Maximizes per-track independence, but duplicates the design system, i18n layer, and interactive glossary while fragmenting the learner experience across disconnected URLs.

## Consequences

- **Frontend/backend schema drift**: Because repositories evolve separately, API contracts can drift. Mitigation: generate each track's TypeScript client from the backend's published OpenAPI schema and fail CI when generated types are stale.
- **Harness duplication across track repositories**: Rules and CI workflows are repeated per backend repo. Mitigation: maintain a track template repository as the canonical baseline.
- **Cross-repository changes**: Features spanning both backend and hub require coordinated pull requests across two repositories.
