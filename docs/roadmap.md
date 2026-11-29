# Under the Hood: Hub Roadmap

**Under the Hood** is an open-source, multi-track interactive learning lab designed to let engineers inspect how real production systems behave from the inside. Recommendation Systems is the first track; Distributed Systems and other AI engineering topics come next.

For the repository topology decision behind this roadmap, see [ADR 001: One Hub Frontend, One Backend Repository per Track](adr/001-hub-and-track-repositories.md).

## Phase 0: Document the Direction (Current)

- Record the multi-track hub architecture decision in [ADR 001](adr/001-hub-and-track-repositories.md).
- Publish this roadmap and the draft [Common Track Contract](track-contract.md).
- Update the hub `README.md` and `docs/architecture.md` to expose available and planned tracks.

## Phase 1: Hub Structure

- Introduce a frontend track registry (`id`, `title`, `status`, `backendBaseUrl`, `lessons`).
- Organize the existing `playground`, `embeddings`, `logq-lab`, and `lessons` feature modules under the `recsys` track.
- Add a hub home view that lists all tracks and their live/planned status.

## Phase 2: Common Track Contract

Refine and enforce the shared HTTP contract across all track backends (see [docs/track-contract.md](track-contract.md), currently in draft):

- `GET /health` for liveness checks.
- `GET /meta` returning `track_id`, display name, backend version, contract version, and supported lessons.
- Published OpenAPI schema used to generate the hub's typed API client, with a CI check failing if the generated client drifts out of date.
- Inspection endpoints mounted under `/inspect/*`.
- Environment-configurable CORS origins.

## Phase 3: Demo Mode (Zero-Setup Fixtures)

- Allow each track to export recorded API responses (for Recommendation Systems: epoch snapshots, LogQ A/B comparison, and sample funnel inspections).
- Enable the hub to run interactive lessons directly from recorded fixtures without requiring learners to clone two repositories, train a model, and start a local API server.

## Phase 4: Track Template Repository

- Publish a starter template repository containing the engineering harness, architecture rules, skills, and automated quality gates so new tracks bootstrap consistently.

## Phase 5: Second Track (Distributed Systems)

- Introduce the Distributed Systems track (scope to be defined) as a standalone backend repository implementing the common track contract and plugged into this hub.
