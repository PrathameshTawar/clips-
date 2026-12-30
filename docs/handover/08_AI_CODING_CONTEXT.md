# 08 — AI Coding Agent Handover (`ReelLoom`)

## 1. Mission & Context
You are working on **ReelLoom**, a Dockerized Next.js 15 + FastAPI + Redis (`arq`) + PostgreSQL 15 AI video clipping platform, plus a Python MCP server (`mcp/src/reelloom_mcp/`).

## 2. Key File Map
| Purpose | Path |
|---|---|
| Compose stack & env wiring | `docker-compose.yml`, `.env.example` |
| Backend entrypoint & routes | `backend/src/main.py`, `backend/src/api/routes/` |
| Backend config & runtime settings | `backend/src/config.py`, `backend/src/runtime_settings.py` |
| AI workflows & prompts | `backend/src/workflows/` |
| FFmpeg / OpenCV media pipeline | `backend/src/media/` |
| `arq` workers | `backend/src/workers/` |
| Frontend theme & fonts | `frontend/src/app/globals.css`, `frontend/src/app/layout.tsx` |
| Landing page & app shell | `frontend/src/components/landing-page.tsx`, `frontend/src/components/app/app-shell.tsx` |
| Brand & site constants | `frontend/src/lib/site.ts`, `frontend/src/app/icon.svg` |
| Server-to-backend auth proxy | `frontend/src/server/backend-api.ts`, `backend/src/auth_headers.py` |
| MCP server & client | `mcp/src/reelloom_mcp/server.py`, `mcp/src/reelloom_mcp/client.py` |

## 3. Rules an AI Agent Must Never Violate
1. **Never bypass `BACKEND_AUTH_SECRET` header signing** between frontend and backend, and never expose `BACKEND_AUTH_SECRET` or `APP_SETTINGS_ENCRYPTION_KEY` to client components.
2. **Never assume `node_modules` or `.venv` exist on the Windows host** when Docker is used—run frontend checks via `docker exec reelloom-frontend pnpm ...` unless local toolchains are installed.
3. **Never reintroduce removed marketing/blog/SEO/pricing routes** (`/blog`, `/[slug]`, `#pricing`, `CreatorOfferBanner`) unless explicitly asked.
4. **Always run `pnpm run lint` (`--max-warnings 0`) and `pnpm run typecheck`** after any frontend edit—Turbopack or `eslint` will fail CI on a single unused import or `<img>` tag.
5. **Respect `LICENSE` (AGPL-3.0)** and verify third-party media licenses (`backend/transitions/circle_transition.mp4`, `backend/fonts/THEBOLDFONT.ttf`) before adding distribution claims.
6. **Always update all 6 `frontend/messages/{en,de,es,id,pt,zh}/` locales** when adding new `useTranslations` keys.
