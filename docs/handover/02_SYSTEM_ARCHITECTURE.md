# 02 — System Architecture (`ReelLoom`)

## 1. High-Level Architecture
`ReelLoom` runs as a 7-service Docker Compose stack (`docker-compose.yml`) sharing a PostgreSQL database, Redis queue, and media volume:

```mermaid
flowchart LR
    U[Browser / Client] -->|HTTP :3107| FE[reelloom-frontend\nNext.js 15 + Better Auth]
    U -->|HTTP :8000| BE[reelloom-backend\nFastAPI]
    MCP_C[MCP Client / Agent] -->|HTTP :9100| MCP[reelloom-mcp\nPython MCP Server]
    MCP -->|REST + Auth| BE
    FE -->|Internal HTTP :8000\nSigned Headers| BE
    FE -->|Prisma| PG[(reelloom-postgres\nPostgreSQL 15)]
    BE -->|SQLAlchemy asyncpg| PG
    BE -->|Enqueue Jobs| RD[(reelloom-redis\nRedis 7)]
    RD -->|Dequeue| W[reelloom-worker]
    RD -->|Dequeue| AW[reelloom-ai-worker\narq]
    W --> PG
    AW --> PG
```

## 2. Services & Responsibilities
| Service | Container | Port | Role |
|---|---|---|---|
| `frontend` | `reelloom-frontend` | `127.0.0.1:3107` | Next.js web UI, Better Auth sessions, Prisma auth tables, API proxy to backend |
| `backend` | `reelloom-backend` | `127.0.0.1:8000` | FastAPI REST API, SSE progress stream, task creation, media serving, social OAuth |
| `worker` | `reelloom-worker` | `8000` (internal) | Background media/export/cleanup worker |
| `ai-worker` | `reelloom-ai-worker` | `8000` (internal) | `arq` worker executing AI clip selection, transcription, and rendering |
| `mcp` | `reelloom-mcp` | `127.0.0.1:9100` | Streamable HTTP / SSE MCP server wrapping backend APIs |
| `postgres` | `reelloom-postgres` | `5432` (internal) | Primary relational store for auth, tasks, clips, exports, and runtime settings |
| `redis` | `reelloom-redis` | `6379` | `arq` job queue, progress pub/sub, and API volume ID coordination |

## 3. Authentication & Trust Boundary
1. **Browser → Frontend**: Authenticated via Better Auth (`better-auth` + Prisma tables in PostgreSQL).
2. **Frontend → Backend**: Next.js server routes (`frontend/src/server/backend-api.ts`) forward requests to `BACKEND_INTERNAL_URL` (`http://backend:8000`) with HMAC-signed headers (`BACKEND_AUTH_SECRET`, verified by `backend/src/auth_headers.py`).
3. **External API / MCP → Backend**: Uses user-generated API keys (`backend/src/api/routes/api_keys.py`) or OAuth tokens (`backend/src/api/routes/mcp_oauth.py`).

## 4. Storage & Media Replication
- Temporary and rendered media live on the shared media volume configured by `backend/src/local_volume.py` and `backend/src/media_storage.py`.
- `backend/src/main.py` publishes the API's volume ID to Redis (`API_VOLUME_KEY`) on startup so workers can verify shared disk access before rendering.
