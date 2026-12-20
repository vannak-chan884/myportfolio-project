# System Architecture

Status: Proposed architecture — confirm before implementation. Aligned with decisions D-003, D-005, D-005a, D-006 and D-008 (2026-12-20).

## 1. High-level structure
- Vue.js 3 SPA: authentication screens, user dashboard, portfolio editor and admin dashboard.
- Public portfolio pages: server-rendered by Laravel (Blade) for SEO (D-005a).
- Laravel REST API: authentication, validation, authorization, business rules, and data access.
- MySQL: relational persistence.
- File storage: local disk for development; production storage decision pending.

## 2. Request flow
Private areas (Vue SPA):
1. Browser loads Vue application.
2. Vue calls Laravel API using Axios.
3. Laravel authenticates the request where required.
4. Laravel validates input and authorizes the requested action.
5. Laravel reads/writes MySQL and file storage.
6. Laravel returns a consistent JSON response.
7. Vue updates the UI.

Public pages: a visitor requests the slug URL, Laravel loads the published portfolio, renders HTML with metadata (canonical, Open Graph, structured data) and returns it. Drafts and unpublished portfolios return not found. `sitemap.xml` (published only) and `robots.txt` are served by Laravel.

## 3. Proposed frontend areas
- Public: landing page (SPA or Blade, to be confirmed). Public portfolio by slug is NOT a SPA area (server-rendered, D-005a).
- Auth: register, login, forgot/reset password.
- Dashboard: overview and management of the user's single portfolio (no portfolio selector, D-003).
- Admin: dashboard overview, user management, portfolio management, account status management (D-006).
- Editor: profile, skills, projects, experience, education, certificates, social links, settings, preview.

## 4. Proposed backend areas
- Authentication endpoints.
- Portfolio endpoints.
- Portfolio section CRUD endpoints.
- Public portfolio page route (server-rendered), sitemap and robots.txt.
- Upload endpoints.
- (Contact-message endpoint excluded from MVP, D-011.)
- Admin endpoints (D-006). Permissions to be defined before implementation.

## 5. Security boundaries
- Every private portfolio mutation must verify ownership through Laravel policies or equivalent authorization.
- Never trust a user_id or portfolio_id supplied by the browser without checking authorization.
- Public endpoints must return published portfolios only.
- Use request validation, safe file handling, rate limiting where appropriate, and secure session/token configuration.
- Keep secrets in environment variables; never commit `.env`.

## 6. API conventions
- Prefix API routes with a version such as `/api/v1` (confirm during setup).
- Use predictable resource naming and HTTP methods.
- Return appropriate HTTP status codes.
- Document request and response examples in `API_DOCUMENTATION.md`.
- Avoid leaking internal exception details in production.

## 7. Open architecture decisions
- Decided: same-domain, Sanctum cookie-based SPA authentication (D-008). One portfolio per user (D-003).
- Admin permission matrix and role storage.
- Account status values and their effect on login and public visibility.
- Local, S3-compatible, or other object storage?
- Deployment and hosting platform?
