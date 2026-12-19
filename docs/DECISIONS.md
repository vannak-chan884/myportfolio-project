# Architecture and Product Decisions

This file is the decision log. Only decisions explicitly approved by the project owner are marked APPROVED.

## Decision status definitions
- PROPOSED: recommendation awaiting owner approval.
- APPROVED: owner has accepted it.
- SUPERSEDED: replaced by a later decision.

## D-001 — Initial technology stack
- Status: PROPOSED
- Proposal: Vue.js 3 Composition API, Laravel REST API, MySQL, Tailwind CSS, Laravel Sanctum, Axios.
- Reason: aligns with the project concept and the owner's stated technology preference.
- Owner decision: Pending.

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
- Rendering strategy: OPEN — evaluate SSR or pre-rendering.
- Owner decision: SEO is required; rendering technology remains pending.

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

## Decision template
### D-XXX — Title
- Status: PROPOSED / APPROVED / SUPERSEDED
- Date:
- Context:
- Options considered:
- Decision:
- Consequences:
- Approved by:
