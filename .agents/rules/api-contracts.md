# Backend API Contracts

This frontend consumes the FastAPI service from `food-recsys` (`VITE_API_BASE_URL`, default `http://localhost:8000`).

## Endpoints Consumed

| Method | Path | Auth Header | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | None | Backend liveness indicator in the header |
| `GET` | `/users` | None | Populate the user selector dropdown |
| `GET` | `/embeddings` | None | Static 2D PCA coordinates of catalog items |
| `POST` | `/inspect/funnel` | None | Full 5-stage Funnel X-Ray (Stage-1 candidates, Stage-2 re-ranking, rank delta, 6 cross-features, per-stage timings, `cache_hit`, `user_point_2d`) |
| `GET` | `/inspect/epochs` | None | Training Time Machine snapshots (`epoch`, `train_loss`, `recall_at_k`, `ndcg_at_k`, shared-PCA 2D points) |
| `GET` | `/inspect/logq-ab` | None | LogQ Popularity Bias A/B comparison (`with_logq`, `without_logq`, deltas, top recommended items) |
| `POST` | `/orders` | `X-API-Key` + `Idempotency-Key` | Simulate a live order to trigger PostgreSQL ACID update + Redis feature refresh |
| `DELETE` | `/cache/users/{user_id}` | `X-API-Key` | Evict Redis user cache to demonstrate cache miss vs. cache hit latency |

## Contract Discipline

- All request/response interfaces live in `src/api/types.ts` and MUST mirror `food_recsys/api/schemas.py`.
- `POST /orders` MUST always generate a unique `Idempotency-Key` per user click (e.g., `crypto.randomUUID()`).
- API errors MUST be normalized into a typed `ApiError` class (`status`, `detail`) in `src/api/recsysClient.ts`.
