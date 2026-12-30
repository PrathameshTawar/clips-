# 05 — Rebranding & UI/UX Analysis (`ReelLoom`)

## 1. Summary of Transformation
The codebase was refactored into **ReelLoom** with an original visual identity, cleaned route surface, and zero legacy brand strings in code, configuration, lockfiles, or UI.

## 2. Naming & Configuration Changes
| Area | Change |
|---|---|
| **Brand / Product** | Renamed to `ReelLoom` / `reelloom` across backend, frontend, MCP, Docker, CI, and 6 locale bundles |
| **Environment Prefix** | Standardized to `REELLOOM_*` |
| **Database & Containers** | PostgreSQL user/DB `reelloom`; containers `reelloom-{frontend,backend,worker,ai-worker,mcp,postgres,redis}` |
| **MCP Package** | Renamed `mcp/src/` package to `reelloom_mcp` with entrypoint `reelloom-mcp` |
| **Site Config** | Updated `frontend/src/lib/site.ts` (`SITE_NAME`, `COMPANY_NAME`, `DEFAULT_SITE_URL`, `GITHUB_URL`, `HOSTED_MCP_URL`) |

## 3. Removed Surface Area
To eliminate third-party marketing, competitor comparisons, and dead/placeholder promotional routes:
- Removed `frontend/src/app/blog/` and `frontend/src/app/[slug]/` SEO routes.
- Removed `frontend/src/components/articles/` (competitor comparison and guide articles), `related-guides.tsx`, `blog-posts.ts`, `seo-pages.ts`, `creator-guides.ts`, `marketing-links.ts`.
- Removed App Store / Product Hunt badges (`app-store-badge.svg`, `APP_STORE_ID`, `PRODUCT_HUNT_URL`), `frontend/public/llms.txt`, `docs/launch-kit.md`, and `CreatorOfferBanner` from `landing-page.tsx`.
- Removed the `#pricing` section (`getPlans`, `BillingIntervalToggle`) from `landing-page.tsx` and `site-footer.tsx`.
- Deleted broken asset `backend/transitions/flat_transition_1.mp4` (contained HTML rather than MP4 video).

## 4. UI/UX Redesign
- **Color Palette** (`frontend/src/app/globals.css`): Replaced warm orange/terracotta with **Indigo/Violet & Emerald** (`--brand: oklch(0.55 0.22 265)` light, `oklch(0.72 0.18 265)` dark, `--radius: 0.625rem`).
- **Typography** (`frontend/src/app/layout.tsx`): Switched display font to `Space_Grotesk` paired with `Geist` and `Geist_Mono`.
- **Brand Assets**: Replaced `icon.png` / `logo.png` / old `assets/banner.jpg` with custom [`icon.svg`](file:///d:/clipings/supoclip/supoclip-main/supoclip-main/frontend/src/app/icon.svg) and AI-generated [`hero-studio.jpg`](file:///d:/clipings/supoclip/supoclip-main/supoclip-main/frontend/public/images/hero-studio.jpg).
- **Layout**: Redesigned `landing-page.tsx` Hero into a 2-column split studio showcase and updated `app-shell.tsx` primary CTA to `bg-brand text-brand-foreground`.
