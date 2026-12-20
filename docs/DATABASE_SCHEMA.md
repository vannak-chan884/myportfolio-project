# Database Schema

Status: Conceptual starting point only. Not approved migrations or final schema. Updated for decisions D-003, D-005, D-006 and D-007 (2026-12-19) and D-005a (2026-12-20).

## 1. Core entities (proposed)
- `users`: authentication identity and account information, including an account status (D-006).
- `portfolios`: portfolio owner, slug, title, status, theme/settings, and SEO-related data (D-005).
- `skills`: skills belonging to a portfolio.
- `projects`: project entries belonging to a portfolio.
- `experiences`: work history belonging to a portfolio.
- `educations`: education entries belonging to a portfolio.
- `certificates`: certificates belonging to a portfolio.
- `social_links`: external profile links belonging to a portfolio.
- `contact_messages`: visitor messages, only if contact form is approved.
- `media` or an equivalent upload reference: optional, depending on Laravel storage design.

No subscription, plan, billing or payment tables are defined (D-007: future scope).

## 2. Relationship (APPROVED, D-003)
- User has exactly one portfolio (one-to-one).
- Portfolio belongs to one user.
- `portfolios.user_id`: foreign key to `users.id`, UNIQUE, NOT NULL.
- Portfolio has many skills, projects, experiences, educations, certificates, and social links.
- Portfolio may have many contact messages if the contact feature is approved.
- No portfolio selector is needed.

## 3. Important data rules
- Use primary keys and foreign keys.
- Add indexes for foreign keys and public slug lookups.
- Public slug must be unique.
- Store publication state explicitly (for example `draft` / `published`).
- Use timestamps.
- Define deletion behavior intentionally; do not cascade-delete user content without an approved policy.
- Store ordering fields for sections/items where users can reorder them.
- Store visibility controls where users can hide individual items.
- Use database constraints where appropriate.

## 4. Tenant isolation
Every portfolio-owned record must be accessed through an authorized portfolio relationship. Because each user has exactly one portfolio, the owner's portfolio can be resolved from the authenticated user, which reduces the need to trust a browser-supplied portfolio ID. Backend authorization must still prevent one user from accessing another user's records, including by guessing IDs.

Admin access (D-006) is a deliberate, separately authorized exception to normal ownership checks. It must be defined by an approved permission matrix and enforced on the backend.

## 5. Decision-driven data needs (PROPOSED, field details pending approval)

### 5.1 Account status and admin role (D-006)
Approved in D-009 (conceptual, field details still subject to schema approval):
- `users.status`: `active` / `suspended` (a `pending` value only if email verification is required).
- `users.role`: `user` / `admin`.
- An admin audit log table (proposed name `admin_audit_logs`): who (admin user), action, target type and id, timestamp. Minimal fields only; no secrets or content copies.

### 5.2 SEO data (D-005)
Public pages need metadata (title, description), canonical URL, Open Graph data, and structured data, and the sitemap must include only published portfolios. Possible storage, all pending approval:
- Fields on `portfolios` for SEO title, description and share image.
- Derived values computed from existing profile fields (no extra columns).
- Which values are user-editable versus generated is not decided.
- The canonical URL derives from the unique slug.

### 5.3 Future subscriptions (D-007)
- No tables or columns are added now.
- Design note only: keep account ownership and portfolio ownership clean (`users` and `portfolios`), so a future subscription can attach to the account without reworking the portfolio schema.

## 6. Pending schema questions
Resolved by decision:
- ~~One or multiple portfolios per user?~~ One (D-003).

Still open:
- Soft deletes required?
- Which fields are public by default?
- Do skills need categories or proficiency levels?
- Should project technologies be a JSON field or normalized relation?
- How should image/media records be modeled?
- Should section ordering and section visibility be stored in a separate table or portfolio settings?
- When is the single portfolio created (at registration or on first use), and what is the initial slug?
- Is email verification required (adds a `pending` status)?
- Which SEO fields are stored versus derived (server-side rendering via D-005a makes derived values easy)?
- Exact audit log fields and retention.
- What happens to the portfolio and content when a user account is deleted? (Deletion policy still requires approval.)

Do not create production migrations from this conceptual document until the owner approves the schema.
