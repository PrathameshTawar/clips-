# 06 — Setup, Execution & Testing (`ReelLoom`)

## 1. Prerequisites
- **Docker Desktop** (Linux containers / WSL2 on Windows)
- API keys in `.env` (see `.env.example`):
  - `ASSEMBLY_AI_API_KEY` (or `TRANSCRIPTION_PROVIDER=whisper` for local Whisper)
  - `LLM` (e.g., `google-gla:gemini-3-flash-preview` or Ollama) + provider key (`GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, etc.)
  - `BACKEND_AUTH_SECRET` & `BETTER_AUTH_SECRET`

## 2. Running with Docker Compose
```powershell
cd d:\clipings\supoclip\supoclip-main\supoclip-main
docker compose up -d --build
```
- **Frontend**: `http://localhost:3107`
- **Backend API & Swagger Docs**: `http://localhost:8000/docs`
- **MCP Server**: `http://localhost:9100`

> **Note on existing Postgres volumes**: If reusing an older Postgres volume that lacks the `reelloom` role/database, create them once with `CREATE ROLE reelloom WITH LOGIN SUPERUSER PASSWORD 'reelloom_password';` and `CREATE DATABASE reelloom OWNER reelloom;`.

## 3. Running Frontend Checks (Inside Container or Local `pnpm`)
```bash
docker exec reelloom-frontend pnpm run lint        # ESLint (--max-warnings 0)
docker exec reelloom-frontend pnpm run typecheck   # prisma generate && tsc --noEmit
docker exec reelloom-frontend pnpm test            # Vitest unit/component suite
```

## 4. Running Backend & MCP Tests
See [`backend/README.md`](../../backend/README.md) and [`mcp/README.md`](../../mcp/README.md):
```bash
# Backend (inside backend/ with uv venv synced)
DATABASE_URL=postgresql+asyncpg://localhost:5432/reelloom \
TEST_DATABASE_URL=postgresql+asyncpg://localhost:5432/reelloom \
REDIS_HOST=127.0.0.1 REDIS_PORT=6379 .venv/bin/pytest

# MCP server
cd mcp && uv run pytest
```

## 5. Verified Status (Current Session)
- `pnpm run lint` (`eslint src --max-warnings 0`): **Pass** (0 errors, 0 warnings)
- `pnpm run typecheck` (`prisma generate && tsc --noEmit`): **Pass**
- Live probes: `http://localhost:3107/` (`200 OK`), `http://localhost:8000/docs` (`200 OK`)
