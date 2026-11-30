# Under the Hood (`under-the-hood`)

**Under the Hood** is an open-source, interactive learning lab built to let software and ML engineers inspect how real production systems behave from the inside. Instead of static diagrams, each track pairs a live backend with interactive visualizations, inline glossary explanations, and hands-on guided lessons.

Built with **Vite + React + TypeScript (`strict`) + Tailwind CSS v4 + TanStack Query + Radix UI**, with full **English (`en`)** and **Brazilian Portuguese (`pt-BR`)** internationalization.

![Under the Hood - Funnel X-Ray](docs/assets/funnel-playground.png)

Additional views: [Start Here](docs/assets/start-here.png), [2D Embedding Space & Time Machine](docs/assets/embeddings-time-machine.png), [LogQ A/B Lab](docs/assets/logq-ab-lab.png), and [Guided Learning Tracks](docs/assets/learning-tracks.png).

## Tracks

| Track                      | Status    | Backend Repository                                                | What You Inspect                                                                                                                                                         |
| :------------------------- | :-------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Recommendation Systems** | Available | [`ErickGCA/food-recsys`](https://github.com/ErickGCA/food-recsys) | Two-Tower neural retrieval, FAISS search, Stage-2 MLP re-ranking, MMR diversity, Redis feature cache latency, 2D PCA Training Time Machine, and LogQ popularity bias A/B |
| **Distributed Systems**    | Planned   | TBD                                                               | Scope to be defined (Phase 5)                                                                                                                                            |

## Architecture & Roadmap

- [Roadmap](docs/roadmap.md): Multi-track hub phases (track registry, common contract, zero-setup demo mode, template repo, second track).
- [ADR 001: One Hub Frontend, One Backend Repository per Track](docs/adr/001-hub-and-track-repositories.md): Why the hub and track backends live in separate repositories.
- [Common Track Contract (Draft)](docs/track-contract.md): Shared HTTP surface for future track backends.
- [Frontend Architecture](docs/architecture.md): Feature-based modular React structure and design system primitives.
- [Recommendation Systems Technical Design (`food-recsys/docs/design.md`)](https://github.com/ErickGCA/food-recsys/blob/main/docs/design.md): Decision-by-decision architecture write-up for the RecSys backend track.

## Prerequisites

- Node.js 22+ and `npm`
- For live Recommendation Systems inspection: the [`food-recsys`](https://github.com/ErickGCA/food-recsys) FastAPI backend running locally on `http://localhost:8000`

## Getting Started

```bash
cp .env.example .env
npm install
bash scripts/install-hooks.sh
npm run dev
```

Open `http://localhost:5173`.

## Quality Gates

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test:coverage
npm run build
```

## License

- **Code:** [MIT License](LICENSE)
- **Educational content (guided lessons, glossary, and docs):** [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
