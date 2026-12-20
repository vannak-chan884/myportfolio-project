# Development Plan

Status: Proposed sequence. Work starts only after owner confirms scope and decisions.
បន្ថែម Admin Dashboard និង SEO ជា Development Tasks ក្នុង MVP ហើយដាក់ Subscription នៅ Future Roadmap។
Updated for decisions D-001, D-003, D-005, D-005a, D-006, D-007 and D-008.

**Gate: no development begins until the owner gives explicit approval.**

## Phase 0 — Discovery and setup
- [ ] Confirm MVP scope and unresolved questions.
- [x] Confirm one vs multiple portfolios per user. Decided: one (D-003).
- [x] Confirm authentication approach. Decided: Sanctum cookie SPA, same domain (D-008).
- [ ] Confirm deployment and hosting approach.
- [ ] Inspect existing repository files before creating application code.
- [ ] Agree coding standards and branch strategy.
- [x] SEO rendering approach compared and decided: Laravel server-rendered public pages (D-005a).
- [ ] Define and get approval for the admin permission matrix and role representation (D-006).
- [ ] Define account status values and their effects (D-006).
- [ ] Approve the field-level schema, including SEO fields and the account status field.
- [ ] Align `ARCHITECTURE.md` and `API_DOCUMENTATION.md` with D-003, D-005 and D-006.

## Phase 1 — Foundation
- [ ] Initialize Laravel backend.
- [x] Initialize Vue 3 frontend (`frontend/`, Vite, Vue Router; 2026-12-20).
- [ ] Configure MySQL and environment variables.
- [x] Configure Tailwind CSS and Axios (Axios client prepared for Sanctum cookies; verified end-to-end only once the backend exists).
- [ ] Configure Sanctum using the selected deployment pattern.
- [ ] Add health check and basic automated tests.

## Phase 2 — Authentication and ownership
- [ ] Register/login/logout.
- [ ] Current-user endpoint.
- [ ] Password reset.
- [ ] Authorization policies and ownership tests.
- [ ] Single-portfolio rule: UNIQUE `portfolios.user_id`, creation flow, and tests for the one-per-user rule.
- [ ] Admin role and backend authorization (per the approved permission matrix), with tests that non-admins are denied.
- [ ] Account status enforcement (per the approved definition).

## Phase 3 — Portfolio management
- [ ] Portfolio retrieval and update for the owner's single portfolio (no portfolio selector).
- [ ] Profile section.
- [ ] Skills CRUD.
- [ ] Projects CRUD.
- [ ] Experience and education CRUD.
- [ ] Certificates and social links.
- [ ] Upload handling and validation.

## Phase 4 — Public portfolio and SEO
Public pages are server-rendered by Laravel (D-005a).
- [ ] Unique slug.
- [ ] Draft/publish/unpublish workflow.
- [ ] Public portfolio route(s) rendering server-side HTML (public JSON endpoint only if needed).
- [ ] Responsive public template (Blade).
- [ ] Owner-only draft preview using the same template, and visibility checks.
- [ ] SEO metadata: title, description, canonical URL.
- [ ] Open Graph metadata.
- [ ] Structured data where appropriate.
- [ ] Sitemap (published portfolios only).
- [ ] robots.txt.
- [ ] Tests that drafts and unpublished portfolios are excluded from public pages, metadata and the sitemap.

## Phase 5 — Admin Dashboard (MVP, D-006)
Starts only after the admin permission matrix is approved.
- [ ] Dashboard Overview.
- [ ] User Management.
- [ ] Portfolio Management.
- [ ] Account Status Management.
- [ ] Pagination for admin lists.
- [ ] Authorization tests for every admin endpoint.

## Phase 6 — Quality and release
- [ ] Security review.
- [ ] Automated tests.
- [ ] Accessibility and responsive checks.
- [ ] Error handling and logging.
- [ ] Deployment plan and backup strategy.

## Future (not in MVP)
- Subscription and payments (D-007). No work or schema is planned now.
- Theme customization and multiple templates.

## Task workflow
Each task should include:
- Objective
- Scope and exclusions
- Dependencies
- Acceptance criteria
- Files likely affected
- Tests required

Claude should report completed work, changed files, tests run, test results, risks, and documentation updates.
