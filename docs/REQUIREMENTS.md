# Requirements

Status: Initial proposal — owner approval required.

## 1. Product goals
- Allow people to register and sign in.
- Allow each user to create and manage portfolio content dynamically.
- Render a public portfolio page for published portfolios.
- Keep each user's private management area and data isolated from other users.
- Support responsive layouts for desktop and mobile.
- Each registered account can own exactly one portfolio.
- Admin Dashboard is included in MVP.
- Public portfolio pages must support SEO.
- Subscription and payment features are excluded from MVP.

## 2. Proposed MVP features

### Account
- Registration, login, logout.
- Password reset.
- Authenticated account profile.
- Email verification: decide whether required for MVP.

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
- Public portfolio page should load data from the API, not hard-coded content.

## 3. Proposed roles
- Visitor
- Registered user
- Platform administrator (admin scope and permissions to be specified)

## 4. Non-functional requirements
- Authorization must be enforced on the backend, not only in the Vue UI.
- Validate and sanitize user input.
- Validate image/file type and size; store uploads safely.
- Use pagination for potentially large lists.
- Provide clear loading, empty, success, and error states.
- Responsive and accessible UI.
- Avoid exposing unpublished portfolio data through public endpoints.
- Add automated tests for authentication, ownership, publishing, and public visibility.

## 5. Acceptance criteria for MVP
1. A user can register and authenticate.
2. User A cannot read, update, or delete User B's private portfolio content.
3. An authenticated user can manage their own profile and portfolio sections.
4. A draft portfolio is not accessible through its public URL.
5. A published portfolio can be viewed by visitors using its slug.
6. Unpublishing removes public access while preserving owner access.
7. Public endpoints return only fields marked for public display.
8. Core flows work on mobile and desktop.

## 6. Questions to resolve with owner
- One portfolio per account or multiple portfolios?
- Should visitors be able to send contact messages?
- Is email verification required for launch?
- Which languages should the platform support?
- Which image storage approach should be used (local in development; production provider TBD)?
- Is an admin panel required in MVP?
- Which template/customization controls are required in MVP?
