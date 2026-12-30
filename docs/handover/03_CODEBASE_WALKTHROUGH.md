# 03 — Codebase Walkthrough (`ReelLoom`)

## 1. Repository Root
- `docker-compose.yml` — Orchestrates `frontend`, `backend`, `worker`, `ai-worker`, `mcp`, `postgres`, and `redis`.
- `.env.example` / `.env` — Runtime configuration (API keys, LLM selection, auth secrets, ports).
- `Makefile` / `start.sh` — Convenience entrypoints for running and testing.
- `init.sql` — Initial database setup script.
- `LICENSE` — AGPL-3.0 license.
- `assets/banner.jpg` — Project banner image.

## 2. Backend (`backend/`)
- `backend/pyproject.toml` & `backend/uv.lock` — Python dependencies managed by `uv`.
- `backend/src/main.py` — FastAPI app factory (`create_app`), lifespan hooks (DB init, runtime settings cache, Redis `API_VOLUME_KEY`), CORS, and route registration.
- `backend/src/config.py` — `Config` class reading env vars + DB-backed runtime settings (`_get_runtime_setting`).
- `backend/src/database.py` & `backend/src/sync_db.py` — Async (`asyncpg`) and sync SQLAlchemy session management.
- `backend/src/models.py` — ORM models for tasks, clips, exports, API keys, social accounts, and settings.
- `backend/src/migrations/sql/` — Timestamped SQL migrations applied on startup/migration.
- `backend/src/api/routes/` — HTTP endpoints:
  - `tasks.py`, `editor.py`, `clip_exports.py`, `media.py` — Clipping, editing, exporting, and media streaming.
  - `account.py`, `api_keys.py`, `admin.py`, `social.py`, `billing.py`, `mcp_oauth.py`, `feature_flags.py`, `feedback.py`, `email_preferences.py`.
- `backend/src/media/` — FFmpeg & OpenCV pipeline:
  - `transcription.py`, `captions.py`, `source_captions.py`
  - `face_detection.py` (`models/face_detection_yunet_2023mar.onnx`), `reframing.py`, `speaker_framing.py`, `talking_head_layout.py`, `interview_layout.py`, `reaction_layout.py`
  - `broll_overlay.py`, `ffmpeg.py`, `timeline.py`, `render_ranges.py`, `upload_ingest.py`
- `backend/src/workflows/` — Structured AI workflows (`pipeline.py`, `planning.py`, `prompts.py`, `schemas.py`, `series.py`, `topic.py`, `recap.py`, `trailer.py`, `llm.py`).
- `backend/src/workers/` — `arq` worker entrypoints (`ai_worker.py`, `cron_worker.py`, `run_workers.py`, `tasks.py`, `job_queue.py`, `progress.py`, `media_cleanup.py`, `media_replication.py`).
- `backend/src/social/` — Social publishing adapters (`youtube.py`, `tiktok.py`, `instagram.py`, `registry.py`).

## 3. Frontend (`frontend/`)
- `frontend/package.json` — Next.js 15, React 19, Prisma, Vitest, Playwright, ESLint.
- `frontend/prisma/` — Prisma schema and 31 migrations for Better Auth & user tables.
- `frontend/messages/{en,de,es,id,pt,zh}/` — `next-intl` translation catalogs.
- `frontend/src/app/` — App Router pages:
  - `page.tsx` (home router: landing vs signed-in workspace), `globals.css` (indigo/violet + emerald theme), `layout.tsx` (`Space_Grotesk` + `Geist`), `icon.svg`.
  - `list/`, `tasks/[id]/`, `tasks/[id]/edit/` (timeline editor), `analytics/`, `settings/` (`api-keys`, `social`, `creator-program`), `admin/`, `demo/`, `faq/`, `changelog/`, `status/`, `privacy/`, `terms/`, `sign-in/`, `sign-up/`, `share/[token]/`, `oauth/consent/`.
- `frontend/src/components/` — UI components (`landing-page.tsx`, `app/app-shell.tsx`, `editor/`, `landing/`, `marketing/site-footer.tsx`, `ui/`).
- `frontend/src/lib/` — Client utilities (`site.ts`, `auth-client.ts`, `generations.ts`, `workflows.ts`, `editor/document.ts`, `editor/render.ts`).
- `frontend/src/server/` — Server-only helpers (`backend-api.ts`, `session.ts`, `prisma.ts`, `affiliates.ts`).

## 4. MCP Server (`mcp/`)
- `mcp/pyproject.toml` & `mcp/src/reelloom_mcp/` — Standalone MCP server (`reelloom-mcp` CLI / HTTP app):
  - `server.py` (MCP tool definitions), `client.py` (async HTTP client to backend), `auth.py` & `oauth.py` (OAuth/API key auth), `config.py`, `http_app.py`.
