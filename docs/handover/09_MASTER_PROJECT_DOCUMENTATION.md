# 09 — Master Project Documentation (`ReelLoom`)

This is the consolidated entry point for **ReelLoom**'s engineering and AI handover documentation.

## Document Index
1. [`01_PROJECT_OVERVIEW.md`](./01_PROJECT_OVERVIEW.md) — Purpose, use cases, and technology stack.
2. [`02_SYSTEM_ARCHITECTURE.md`](./02_SYSTEM_ARCHITECTURE.md) — 7-container Docker topology, trust boundaries, and data flow.
3. [`03_CODEBASE_WALKTHROUGH.md`](./03_CODEBASE_WALKTHROUGH.md) — Directory and module map across `backend/`, `frontend/`, and `mcp/`.
4. [`04_EXECUTION_FLOW.md`](./04_EXECUTION_FLOW.md) — Startup sequence, clipping pipeline lifecycle, and editor/export flow.
5. [`05_REBRANDING_ANALYSIS.md`](./05_REBRANDING_ANALYSIS.md) — Complete summary of naming, route removal, asset cleanup, and UI/UX redesign.
6. [`06_SETUP_AND_TESTING.md`](./06_SETUP_AND_TESTING.md) — Running with Docker Compose, verification commands, and observed check results.
7. [`07_DEVELOPMENT_GUIDE.md`](./07_DEVELOPMENT_GUIDE.md) — How to add endpoints, AI workflows, pages, and follow repo conventions.
8. [`08_AI_CODING_CONTEXT.md`](./08_AI_CODING_CONTEXT.md) — Quick-reference file map and strict guardrails for AI coding agents.

## Quick Start for New Engineers / AI Agents
1. Read `02_SYSTEM_ARCHITECTURE.md` and `08_AI_CODING_CONTEXT.md` first.
2. Start the stack: `docker compose up -d --build` (or `docker compose up -d --no-build` if images are already built).
3. Verify health:
   - Frontend: `http://localhost:3107/`
   - Backend Swagger: `http://localhost:8000/docs`
   - Frontend checks: `docker exec reelloom-frontend pnpm run lint && docker exec reelloom-frontend pnpm run typecheck`
4. Before distributing publicly, replace placeholder values in `frontend/src/lib/site.ts`, write real `privacy` and `terms` copy, and audit `backend/transitions/circle_transition.mp4` and `backend/fonts/THEBOLDFONT.ttf`.
