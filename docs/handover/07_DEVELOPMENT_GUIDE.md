# 07 — Development Guide (`ReelLoom`)

## 1. How to Add a New Feature

### Adding a Backend Endpoint
1. Define/update SQL migration in `backend/src/migrations/sql/` and ORM model in `backend/src/models.py`.
2. Add business logic in `backend/src/services/` (keep routes thin).
3. Create or update the FastAPI router in `backend/src/api/routes/` and register it in `backend/src/main.py`.
4. Add unit/integration tests under `backend/tests/unit/` or `backend/tests/integration/`.

### Adding a New AI Workflow
1. Implement workflow logic/prompts/schemas in `backend/src/workflows/` (follow patterns in `series.py`, `topic.py`, `recap.py`, `trailer.py`).
2. Register workflow metadata in `backend/src/workflows/options.py` and `frontend/src/lib/workflows.ts`.
3. Add workflow UI controls in `frontend/src/components/workflow-picker.tsx`.

### Adding a Frontend Page or Component
1. Add route under `frontend/src/app/<route>/page.tsx` and translations in all 6 locale folders (`frontend/messages/{en,de,es,id,pt,zh}/`).
2. Use `frontend/src/lib/site.ts` for site/brand constants and `frontend/src/server/backend-api.ts` for authenticated server-to-backend calls.
3. Run `pnpm run lint` (`--max-warnings 0`) and `pnpm run typecheck` before committing.

## 2. Coding Conventions
- **TypeScript**: Strict mode, zero ESLint warnings (`eslint src --max-warnings 0`), use `next/image` (`<Image />`) instead of raw `<img>`.
- **Python**: Async SQLAlchemy (`asyncpg`) in FastAPI routes/services; `Config` (`backend/src/config.py`) for env + DB runtime settings; structured logging via `backend/src/observability.py`.
- **Styling**: Use semantic CSS variables from `frontend/src/app/globals.css` (`bg-brand`, `text-brand`, `bg-canvas`, `bg-card`, `text-foreground`) rather than hardcoded hex colors.
- **Git Workflow**: Small, focused commits; never commit `.env`, secrets, or `node_modules/`.
