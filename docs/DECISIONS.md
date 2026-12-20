# Architecture and Product Decisions

This file is the decision log. Only decisions explicitly approved by the project owner are marked APPROVED.

## Decision status definitions
- PROPOSED: recommendation awaiting owner approval.
- APPROVED: owner has accepted it.
- SUPERSEDED: replaced by a later decision.

## D-001 — Initial technology stack
- Status: APPROVED
- Date: 2026-12-20
- Decision: Vue.js 3 Composition API, Laravel REST API, MySQL, Tailwind CSS, Laravel Sanctum, Axios.
- Reason: aligns with the project concept and the owner's stated technology preference.
- Note: Pinia and Vue Router remain as listed in PROJECT_CONTEXT (Pinia optional, confirm when needed). D-005a keeps the stack unchanged (no new framework added).
- Approved by: project owner (2026-12-20)

## D-002 — Multi-user product model
- Status: PROPOSED
- Proposal: users register and manage their own portfolio content; public visitors can view published portfolios.
- Owner decision: Pending detailed scope approval.

## D-003 — Portfolio Count Per Account
- Status: APPROVED
- Decision: One account can own exactly one portfolio.
- Database implication: portfolios.user_id must be UNIQUE.
- Dashboard implication: No portfolio selector is required.
- Future changes require an explicit architecture review.

## D-004 — Shared AI workflow
- Status: PROPOSED
- Proposal: GitHub repository is the source of truth; ChatGPT handles analysis/design/review; Claude handles implementation; owner approves decisions and tests.
- Owner decision: Pending.

## D-005 — SEO Support
- Status: APPROVED
- Decision: Public portfolios must be SEO-friendly.
- Requirements: Unique metadata, canonical URLs, Open Graph,
  sitemap, robots.txt and structured data where appropriate.
- Rendering strategy: see D-005a.
- Owner decision: SEO is required.

### D-005a — Public page rendering approach for SEO
- Status: APPROVED (owner delegated the choice to Claude on 2026-12-20; owner may overrule during PR review)
- Date: 2026-12-20
- Context: options were compared in `SEO_RENDERING_OPTIONS.md`. Public pages are created at runtime, so build-time prerendering does not fit. Production hosting (Node.js availability) is undecided.
- Decision: Option E. Laravel serves public portfolio pages as server-rendered HTML (Blade), including metadata, canonical URL, Open Graph, structured data, sitemap and robots.txt. The Vue 3 SPA is used for authentication, dashboard, editor and admin.
- Consequences:
  - No Node.js server is required in production. The approved stack is unchanged.
  - Public page content is rendered server-side from the same data layer, not by the Vue SPA.
  - Editor preview should open the owner-only server-rendered draft page (same template, to avoid drift). Exact design to be confirmed in ARCHITECTURE.md.
  - Public pages need minimal JavaScript only. Public template customization later is done in Blade.
  - Revisit (new decision, supersede) if Node.js hosting is confirmed and richer interactive public templates are required.
- Approved by: project owner (delegated to Claude, 2026-12-20)

## D-006 — Admin Dashboard
- Status: APPROVED
- Decision: An Admin Dashboard is included in MVP.
- Initial modules: Dashboard Overview, User Management,
  Portfolio Management and Account Status Management.
- Authorization: Backend-enforced role and permission checks.
- Detailed admin permissions remain to be defined.

## D-007 — Subscription System
- Status: APPROVED
- Decision: Subscription functionality is deferred to a future phase.
- MVP: No payment processing or paid-plan enforcement.
- Architecture: Avoid decisions that prevent future plan integration.
- Future possibilities: Free, Pro and Premium plans.

## D-008 — Sanctum authentication pattern
- Status: APPROVED
- Date: 2026-12-20
- Decision: Laravel Sanctum cookie-based SPA authentication, with the Vue frontend and the Laravel API on the same domain.
- Consequences: CSRF cookie flow and same-site cookie configuration are required.
- Approved by: project owner (2026-12-20)

## D-009 — Admin permissions and account status
- Status: APPROVED (owner accepted Claude's recommendations, 2026-12-20), except email verification, which stays open.
- Date: 2026-12-20
- Decision (details in `ADMIN_PERMISSIONS.md`):
  - Roles: Visitor, User, Admin. No super-admin in MVP.
  - Admin role stored as a `role` value on `users`; admins are created by seeder/artisan command, never by public registration.
  - Account statuses: `active` and `suspended`. Suspended accounts cannot log in; their portfolio is hidden and excluded from the sitemap; draft/published state is preserved.
  - Admins can view aggregates, list/search users and portfolios, suspend/reactivate, unpublish, and view portfolio content read-only. Admins cannot edit user content or passwords.
  - Deletion of users/portfolios by admins is excluded from MVP until a deletion policy is approved.
  - A minimal admin audit log is included in MVP.
  - Safeguards: backend-enforced admin prefix, no self-suspension, last active admin protected, paginated lists, denial tests for every admin endpoint.
- Open: email verification (would add a `pending` status).
- Approved by: project owner (2026-12-20)

## D-010 — Portfolio creation timing and initial slug
- Status: APPROVED (owner accepted Claude's recommendation, 2026-12-20)
- Decision: the account's single portfolio is created automatically at registration, in `draft` state. The initial slug is derived from the user's name and made unique; the user can change it later. Slug rules (reserved words, change/redirect behavior) remain to be defined.
- Consequences: every user always has exactly one portfolio; no "create portfolio" endpoint is needed.
- Approved by: project owner (2026-12-20)

## D-011 — Contact messages
- Status: APPROVED (2026-12-20)
- Decision: visitor contact messages are excluded from the MVP. No `contact_messages` table or endpoint in MVP. Users may still show their own public contact details (with visibility control).
- Consequences: reduces spam-handling scope. Can be added later via a new decision.
- Approved by: project owner (2026-12-20)

## D-012 — File storage for development
- Status: APPROVED (2026-12-20)
- Decision: local disk storage for development. Production storage is decided together with hosting.
- Approved by: project owner (2026-12-20)

## Remaining open questions
1. (Resolved) Admin permissions: see D-009.
2. (Resolved) Account status values and effects: see D-009.
3. (Resolved) Portfolio creation and initial slug: see D-010. Slug rules (reserved words, change behavior) still to define.
4. Email verification required for MVP? (adds a `pending` status if yes)
5. (Resolved) Contact messages: out of MVP, see D-011.
6. Supported languages.
7. Production file storage, hosting and deployment (development storage decided in D-012).
8. Remaining schema questions listed in `DATABASE_SCHEMA.md`.
9. D-002 and D-004 remain PROPOSED.

## Decision template
### D-XXX — Title
- Status: PROPOSED / APPROVED / SUPERSEDED
- Date:
- Context:
- Options considered:
- Decision:
- Consequences:
- Approved by:
