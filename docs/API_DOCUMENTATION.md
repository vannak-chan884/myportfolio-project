# API Documentation

Status: Draft conventions only. Endpoints are not implemented or approved yet.

## 1. General
- Proposed base path: `/api/v1`
- Format: JSON
- Authentication: Laravel Sanctum (exact SPA authentication configuration TBD)
- Validation errors should use a consistent JSON structure.

## 2. Candidate endpoint groups

### Authentication
- `POST /register`
- `POST /login`
- `POST /logout`
- `GET /user`
- Password reset endpoints (framework-supported flow to be defined)

### Portfolio management
- `GET /portfolios`
- `POST /portfolios`
- `GET /portfolios/{portfolio}`
- `PATCH /portfolios/{portfolio}`
- `DELETE /portfolios/{portfolio}`
- `POST /portfolios/{portfolio}/publish`
- `POST /portfolios/{portfolio}/unpublish`

### Portfolio sections
Potential nested resources:
- `/portfolios/{portfolio}/skills`
- `/portfolios/{portfolio}/projects`
- `/portfolios/{portfolio}/experiences`
- `/portfolios/{portfolio}/educations`
- `/portfolios/{portfolio}/certificates`
- `/portfolios/{portfolio}/social-links`

### Public portfolio
- `GET /public/portfolios/{slug}`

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
