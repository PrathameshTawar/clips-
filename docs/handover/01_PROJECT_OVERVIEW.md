# 01 — Project Overview (`ReelLoom`)

## 1. What is ReelLoom?
**ReelLoom** is a self-hostable, AI-powered short-form video clipping studio. Given a long-form video (YouTube URL, Twitch/Kick VOD or clip, or direct file upload), it downloads or ingests the media, transcribes spoken audio with word-level timestamps, uses an LLM to identify high-impact segments, reframes horizontal video to vertical `9:16` with face-centered tracking, burns in word-synced captions and hook titles, and optionally overlays B-roll or publishes directly to connected social platforms.

## 2. Problem & Use Cases
- **Problem**: Long-form creators (podcasts, streams, interviews, talks) spend hours manually scrubbing timelines to find shareable moments, crop speakers into `9:16`, and subtitle every word.
- **Who uses it**:
  - Solo creators & video editors running locally via Docker Compose.
  - Teams or agencies deploying the web UI + API + worker stack on a server.
  - AI agents / automation clients connecting via the **MCP server** (`mcp/src/reelloom_mcp/`) or **REST API** (`/docs`).
- **Real-world workflows**:
  - Highlight clipping (3–7 viral-scored clips per video).
  - Structured workflows (`backend/src/workflows/`): `series`, `topic`, `recap`, `trailer`.
  - Interactive browser timeline editing (`frontend/src/lib/editor/`) and preset exports (`clip_exports`).

## 3. Core Technologies & Dependencies
| Layer | Stack |
|---|---|
| **Frontend** | Next.js 15 (`App Router`, Turbopack), React 19, TypeScript, Tailwind CSS v4, Radix UI, `next-intl` (6 locales: `en`, `de`, `es`, `id`, `pt`, `zh`), Better Auth, Prisma ORM |
| **Backend API** | Python 3.11+, FastAPI, Uvicorn, SQLAlchemy (asyncpg), Alembic/SQL migrations |
| **Job Queue & Workers** | Redis + `arq` (`ai-worker` and `worker` containers) |
| **Database** | PostgreSQL 15 (`reelloom` database) |
| **Media & AI Pipeline** | `ffmpeg`, `yt-dlp`, `pydantic-ai` (Gemini, OpenAI, Anthropic, OpenRouter, Ollama), `assemblyai` / local `openai-whisper`, OpenCV (`face_detection_yunet_2023mar.onnx`), `srt` |
| **MCP Server** | Python 3.12+, `mcp[cli]`, `httpx`, `pydantic` (`reelloom-mcp` on port `9100`) |
| **Testing** | `pytest` (backend & MCP), `vitest` + `@testing-library/react` + `playwright` (frontend), `eslint` + `tsc --noEmit` |
