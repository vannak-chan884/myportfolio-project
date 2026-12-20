# Changelog

All notable project and documentation changes should be recorded here.

## Unreleased

### 2026-12-20 — Frontend foundation (code)
- Added `frontend/`: Vue 3 (Composition API) with Vite, Vue Router, Tailwind CSS v4, Axios, and Vitest. The Axios client targets `/api/v1` with credentials and XSRF handling for Sanctum cookie auth (D-008). The Vite dev server proxies `/api` and `/sanctum` to the Laravel backend.
- Placeholder home view only. Public portfolio pages are not SPA routes (D-005a). Pinia not installed (optional, not yet confirmed as needed).
- Tests: 2 passing (Vitest). Production build succeeds.
- Backend not started: Composer could not reach Packagist from this session (host not allowed). Backend foundation is pending.
- No database migrations created.

### 2026-12-20 — Documentation aligned with owner decisions (documentation only)
- `DECISIONS.md`: D-001 (stack) APPROVED; added D-005a (public pages rendered by Laravel/Blade for SEO, chosen by delegation, reviewable in PR) and D-008 (Sanctum cookie SPA, same domain); added remaining open questions. Owner wording of D-003, D-005, D-006, D-007 preserved.
- `SEO_RENDERING_OPTIONS.md` added: options comparison and the D-005a decision.
- `DATABASE_SCHEMA.md`: one-to-one user/portfolio, `portfolios.user_id` UNIQUE NOT NULL; proposed data needs for account status, admin role and SEO fields; updated schema questions. No tables for subscriptions.
- `REQUIREMENTS.md`: SEO, Admin Dashboard, one-portfolio rule, out-of-scope items, acceptance criteria 9 to 12.
- `DEVELOPMENT_PLAN.md`: approval gate, Phase 0 tasks, admin and SEO phases, future section. Owner's Khmer note kept.
- `ARCHITECTURE.md` and `API_DOCUMENTATION.md`: aligned to a single portfolio (`/portfolio`), server-rendered public pages, admin area, and Sanctum cookie auth. Admin routes are candidates only.
- No application code or database migrations created. Technology stack unchanged.
- Created initial shared project knowledge documents.
- Recorded proposed product scope, architecture, database concepts, API conventions, and development phases.
- No application code or database migrations are represented as implemented by this documentation.
