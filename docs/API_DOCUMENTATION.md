# API Documentation

Status: Draft conventions only. Endpoints are not implemented or approved yet.

## 1. General
- Proposed base path: `/api/v1`
- Format: JSON
- Authentication: Laravel Sanctum cookie-based SPA authentication, same domain (D-008). CSRF cookie flow details to be defined.
- Validation errors should use a consistent JSON structure.

## 2. Candidate endpoint groups

### Authentication
- `POST /register`
- `POST /login`
- `POST /logout`
- `GET /user`
- Password reset endpoints (framework-supported flow to be defined)

### Portfolio management (one portfolio per account, D-003)
The owner's portfolio is resolved from the authenticated user, so no portfolio ID is accepted from the browser. Whether creation happens at registration or via `POST` is an open question.
- `GET /portfolio`
- `POST /portfolio` (only if not auto-created; must fail if one already exists)
- `PATCH /portfolio`
- `DELETE /portfolio` (deletion policy to be approved)
- `POST /portfolio/publish`
- `POST /portfolio/unpublish`

### Portfolio sections
Potential nested resources:
- `/portfolio/skills`
- `/portfolio/projects`
- `/portfolio/experiences`
- `/portfolio/educations`
- `/portfolio/certificates`
- `/portfolio/social-links`

### Public portfolio
Per D-005a, the public portfolio page is server-rendered HTML by Laravel, not a JSON-only endpoint. Route and URL format to be defined (slug-based). A public JSON endpoint is optional and only if a need appears.
- Public page by slug (HTML, published portfolios only)
- `GET /sitemap.xml` (published portfolios only)
- `GET /robots.txt`

### Admin (D-006)
Candidate groups only. The permission matrix must be approved before any admin endpoint is implemented. All admin endpoints require backend authorization.
- Dashboard overview
- User management
- Portfolio management
- Account status management

These are planning examples, not a commitment to exact routes. Confirm route naming and payload contracts before implementation.

## 3. Response conventions to decide
- Success response envelope.
- Pagination format.
- Validation error format.
- Authentication failure format.
- Not-found and authorization response behavior.

## 4. API change process
When an endpoint changes:
1. Update this document.
2. Record breaking changes in `CHANGELOG.md`.
3. Add/update backend tests.
4. Inform frontend implementation of the new contract.
