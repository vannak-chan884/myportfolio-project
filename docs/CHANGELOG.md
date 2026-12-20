# Changelog

All notable project and documentation changes should be recorded here.

## Unreleased

### 2026-12-20 — Documentation aligned with owner decisions (documentation only)
- `DECISIONS.md`: D-001 (stack) APPROVED; added D-005a (public pages rendered by Laravel/Blade for SEO, chosen by delegation, reviewable in PR) and D-008 (Sanctum cookie SPA, same domain); added remaining open questions. Owner wording of D-003, D-005, D-006, D-007 preserved.
- `SEO_RENDERING_OPTIONS.md` added: options comparison and the D-005a decision.
- `DATABASE_SCHEMA.md`: one-to-one user/portfolio, `portfolios.user_id` UNIQUE NOT NULL; proposed data needs for account status, admin role and SEO fields; updated schema questions. No tables for subscriptions.
- `REQUIREMENTS.md`: SEO, Admin Dashboard, one-portfolio rule, out-of-scope items, acceptance criteria 9 to 12.
- `DEVELOPMENT_PLAN.md`: approval gate, Phase 0 tasks, admin and SEO phases, future section. Owner's Khmer note kept.
- `ARCHITECTURE.md` and `API_DOCUMENTATION.md`: aligned to a single portfolio (`/portfolio`), server-rendered public pages, admin area, and Sanctum cookie auth. Admin routes are candidates only.
- Added `ADMIN_PERMISSIONS.md` and D-009 (APPROVED by owner, except email verification which remains open): roles, `active`/`suspended` statuses, permission matrix, safeguards and a minimal admin audit log. Updated DATABASE_SCHEMA, REQUIREMENTS and DEVELOPMENT_PLAN accordingly.
- Recorded D-010 (portfolio auto-created at registration in draft state, initial slug from name), D-011 (contact messages out of MVP) and D-012 (local dev storage), approved by the owner. Aligned API, schema, requirements, architecture, project context and plan. Email verification and languages remain open.
- No application code or database migrations created. Technology stack unchanged.
- Created initial shared project knowledge documents.
- Recorded proposed product scope, architecture, database concepts, API conventions, and development phases.
- No application code or database migrations are represented as implemented by this documentation.
