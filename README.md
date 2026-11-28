# Food RecSys Lab

Interactive **Visual Learning Lab & RecSys Playground** for the [`food-recsys`](https://github.com/ErickGCA/food-recsys) Two-Tower + FAISS + Stage-2 Ranker backend.

Built with **Vite + React + TypeScript (`strict`) + Tailwind CSS v4 + TanStack Query**, with full **English (`en`)** and **Brazilian Portuguese (`pt-BR`)** internationalization.

## Prerequisites

- Node.js 22+ and `npm`
- The [`food-recsys`](https://github.com/ErickGCA/food-recsys) FastAPI backend running locally on `http://localhost:8000`

## Getting Started

```bash
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Quality Gates

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

## Architecture

See [docs/architecture.md](docs/architecture.md) and [AGENTS.md](AGENTS.md).
