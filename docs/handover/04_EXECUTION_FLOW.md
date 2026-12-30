# 04 — Execution Flow (`ReelLoom`)

## 1. Startup Lifecycle
1. `reelloom-postgres` and `reelloom-redis` start and pass healthchecks.
2. `reelloom-backend` starts via `uvicorn src.main:app`:
   - `init_db()` ensures database schema readiness.
   - `load_runtime_settings_cache(db)` loads DB-backed overrides into memory.
   - `JobQueue.get_pool()` connects to Redis and publishes `API_VOLUME_KEY` (`local_volume.volume_id(temp_dir)`).
3. `reelloom-ai-worker` and `reelloom-worker` connect to PostgreSQL and Redis and poll `arq` queues.
4. `reelloom-frontend` starts Next.js (`pnpm dev` / `next start` on port `3107`), exposing `/api/auth/get-session` for healthchecks.
5. `reelloom-mcp` starts on port `9100` and proxies authenticated tool calls to `reelloom-backend`.

## 2. Clipping Request Lifecycle
```mermaid
sequenceDiagram
    participant U as User Browser
    participant FE as Next.js Frontend
    participant BE as FastAPI Backend
    participant RD as Redis (arq)
    participant AW as AI Worker

    U->>FE: Submit YouTube URL or Upload
    FE->>BE: POST /tasks (signed auth headers)
    BE->>BE: Preflight metadata & limits check
    BE->>RD: Enqueue clip job
    BE-->>FE: 202 / task_id
    U->>BE: Subscribe to SSE progress stream
    RD->>AW: Dequeue task
    AW->>AW: Download (yt-dlp) / Ingest upload
    AW->>AW: Transcribe (AssemblyAI or Whisper)
    AW->>AW: LLM segment selection + virality scoring
    AW->>AW: Face-tracked 9:16 crop + word-synced captions (FFmpeg)
    AW-->>RD: Publish progress updates
    AW->>BE: Persist clips & status=completed
    BE-->>U: SSE completion event + clip URLs
```

## 3. Interactive Editing & Export Flow
1. Opening `/tasks/[id]/edit` loads the task's `editor_document.py` JSON state.
2. Browser-side edits (trim, split, merge, caption tweaks) are cached locally (`frontend/src/lib/editor/draft-cache.ts`) and persisted via `backend/src/api/routes/editor.py`.
3. Exporting triggers `clip_exports.py` to render final `mp4` presets via `ffmpeg` and store export metadata.
