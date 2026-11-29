# Common Track Contract (Draft)

> **Status: Draft (Phase 2).** This contract defines the minimal HTTP surface every **Under the Hood** track backend will implement so the hub frontend can consume all tracks consistently. Exact payload schemas will be finalized when the second track begins.

## Required Endpoints

| Method         | Path            | Purpose                                                                                                                                 |
| :------------- | :-------------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`          | `/health`       | Liveness probe returning `200 OK` with `{"status": "ok"}`.                                                                              |
| `GET`          | `/meta`         | Track metadata: `track_id`, `display_name`, `backend_version`, `contract_version`, and the list of `lessons` supported by this backend. |
| `GET`          | `/openapi.json` | Published OpenAPI 3.x specification for typed client generation.                                                                        |
| `GET` / `POST` | `/inspect/*`    | Track-specific inspection endpoints powering the interactive visual panels.                                                             |

## Draft `GET /meta` Response Shape

```json
{
  "track_id": "recsys",
  "display_name": "Recommendation Systems",
  "backend_version": "0.1.0",
  "contract_version": "0.1-draft",
  "lessons": ["embeddings", "two-tower-faiss", "popularity-logq", "ranking-diversity"]
}
```

## Client Generation & Drift Prevention

- Every track backend publishes an OpenAPI schema.
- The hub frontend generates its typed TypeScript API client directly from each track's OpenAPI schema.
- A CI check fails if the committed client diverges from the schema.

## Cross-Origin Configuration (CORS)

- Allowed CORS origins MUST be configurable via an environment variable (for example `CORS_ORIGINS=http://localhost:5173`) so local development and hosted deployments work without hardcoding origins.
