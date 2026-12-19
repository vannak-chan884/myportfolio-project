# System Architecture

Status: Proposed architecture — confirm before implementation.

## 1. High-level structure
- Vue.js 3 SPA: user dashboard, authentication screens, portfolio editor, and public portfolio renderer.
- Laravel REST API: authentication, validation, authorization, business rules, and data access.
- MySQL: relational persistence.
- File storage: local disk for development; production storage decision pending.

## 2. Request flow
1. Browser loads Vue application.
2. Vue calls Laravel API using Axios.
3. Laravel authenticates the request where required.
4. Laravel validates input and authorizes the requested action.
5. Laravel reads/writes MySQL and file storage.
6. Laravel returns a consistent JSON response.
7. Vue updates the UI.

## 3. Proposed frontend areas
- Public: landing page, public portfolio by slug.
- Auth: register, login, forgot/reset password.
- Dashboard: overview and portfolio management.
- Editor: profile, skills, projects, experience, education, certificates, social links, settings, preview.

## 4. Proposed backend areas
- Authentication endpoints.
- Portfolio endpoints.
- Portfolio section CRUD endpoints.
- Public portfolio read endpoint.
- Upload endpoints.
- Contact-message endpoint (if approved).
- Admin endpoints (if admin scope is approved).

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
- Same-domain SPA + API or separate domains?
- Sanctum cookie-based SPA authentication or another supported deployment pattern?
- One portfolio per user or many?
- Local, S3-compatible, or other object storage?
- Deployment and hosting platform?
