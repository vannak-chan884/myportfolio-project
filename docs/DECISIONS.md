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

## D-003 — Portfolio count per account
- Status: OPEN
- Options: one portfolio per account or multiple portfolios per account.
- Owner decision: Pending.

## D-004 — Shared AI workflow
- Status: PROPOSED
- Proposal: GitHub repository is the source of truth; ChatGPT handles analysis/design/review; Claude handles implementation; owner approves decisions and tests.
- Owner decision: Pending.

## Decision template
### D-XXX — Title
- Status: PROPOSED / APPROVED / SUPERSEDED
- Date:
- Context:
- Options considered:
- Decision:
- Consequences:
- Approved by:
