# Requirements

Status: Initial proposal updated with approved decisions D-001, D-003, D-005, D-005a, D-006, D-007 and D-008. Items not tied to an approved decision still require owner approval.

## 1. Product goals
- Allow people to register and sign in.
- Allow each user to create and manage portfolio content dynamically.
- Render a public page for published portfolios, optimized for search engines and sharing (D-005).
- Keep each user's private management area and data isolated from other users.
- Support responsive layouts for desktop and mobile.
- Provide platform administrators with an Admin Dashboard (D-006).

## 2. MVP features

### Account
- Registration, login, logout.
- Password reset.
- Authenticated account profile.
- Email verification: decide whether required for MVP.

### Portfolio model (APPROVED, D-003)
- Each account owns exactly one portfolio.
- No portfolio selector or multi-portfolio management is needed.

### Portfolio profile
- Display name and professional headline.
- Profile photo and optional cover image.
- Biography/about section.
- Location and contact details, with user-controlled public visibility.

### Content management
- Skills.
- Projects, including title, description, image, technologies, and optional external links.
- Work experience.
- Education.
- Certificates.
- Social links.

Each content type should support create, view, update, delete, and (where useful) ordering and visibility controls.

### Publishing
- Unique public slug.
- Draft and published states.
- Preview before publishing.
- Unpublish capability.
- Public page only exposes fields intended for public display.

### Portfolio presentation
- At least one responsive template for MVP.
- Theme customization and multiple templates may be later-phase features.
- Public portfolio pages render dynamic data from the database, not hard-coded content. Per D-005a they are rendered server-side by Laravel; the Vue SPA is used for the private areas.

### SEO (APPROVED, D-005)
Public portfolio pages must be SEO-friendly, including where appropriate:
- Page metadata (title, description).
- Canonical URLs.
- Open Graph metadata.
- Sitemap (published portfolios only).
- robots.txt.
- Structured data.
- Draft or unpublished portfolios must not be indexable or listed.

Rendering approach (D-005a): Laravel server-rendered public pages (Blade). See `SEO_RENDERING_OPTIONS.md`.

### Admin Dashboard (APPROVED scope, D-006)
- Dashboard Overview.
- User Management.
- Portfolio Management.
- Account Status Management.

Rules:
- Authorization is enforced on the backend.
- Admin permissions are defined in `ADMIN_PERMISSIONS.md` (D-009, approved): admins moderate (suspend, unpublish, read-only view) but do not edit user content; no admin deletion in MVP; minimal audit log included.

## 3. Roles
- Visitor
- Registered user
- Platform administrator (in MVP; permissions to be defined before implementation)

## 4. Out of scope for MVP
- Payments, subscriptions and billing (APPROVED as future scope, D-007). Extensibility should be kept in mind without adding unnecessary tables or code.
- Visitor contact messages (D-011).
- Theme customization and multiple templates (later-phase, unless the owner decides otherwise).
- Admin moderation features beyond the four Admin Dashboard areas listed above are not approved.

## 5. Non-functional requirements
- Authorization must be enforced on the backend, not only in the Vue UI.
- Validate and sanitize user input.
- Validate image/file type and size; store uploads safely.
- Use pagination for potentially large lists (including admin lists).
- Provide clear loading, empty, success, and error states.
- Responsive and accessible UI.
- Avoid exposing unpublished portfolio data through public endpoints, the sitemap or page metadata.
- Add automated tests for authentication, ownership, publishing, public visibility, and admin authorization.

## 6. Acceptance criteria for MVP
1. A user can register and authenticate.
2. User A cannot read, update, or delete User B's private portfolio content.
3. An authenticated user can manage their own profile and portfolio sections.
4. A draft portfolio is not accessible through its public URL.
5. A published portfolio can be viewed by visitors using its slug.
6. Unpublishing removes public access while preserving owner access.
7. Public endpoints return only fields marked for public display.
8. Core flows work on mobile and desktop.
9. A user cannot own more than one portfolio (enforced by a database UNIQUE constraint on `portfolios.user_id` and by application logic).
10. Published public pages provide metadata, a canonical URL and Open Graph data; the sitemap lists only published portfolios; robots.txt is served; structured data is present where appropriate.
11. Admin Dashboard features (Overview, User Management, Portfolio Management, Account Status Management) are available only to authorized administrators, and a non-admin is denied by the backend.
12. No payment or subscription functionality exists in the MVP.

## 7. Questions to resolve with owner
Resolved:
- ~~One portfolio per account or multiple portfolios?~~ One (D-003).
- ~~Is an admin panel required in MVP?~~ Yes (D-006).
- ~~Is SEO required?~~ Yes (D-005). Rendering approach: Laravel server-rendered public pages (D-005a).
- ~~Should visitors be able to send contact messages?~~ No, out of MVP (D-011).
- ~~When is the single portfolio created?~~ At registration, in draft state; initial slug derived from the user's name, editable (D-010).
- ~~Image storage in development?~~ Local disk (D-012).

Still open:
- Is email verification required for launch?
- Which languages should the platform support?
- Production image storage provider (with hosting).
- Which template/customization controls are required in MVP?
- Slug rules: reserved words, change behavior and redirects.
