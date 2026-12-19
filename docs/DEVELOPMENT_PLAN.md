# Development Plan

Status: Proposed sequence. Work starts only after owner confirms scope and decisions.
បន្ថែម Admin Dashboard និង SEO ជា Development Tasks ក្នុង MVP ហើយដាក់ Subscription នៅ Future Roadmap។

## Phase 0 — Discovery and setup
- [ ] Confirm MVP scope and unresolved questions.
- [ ] Confirm one vs multiple portfolios per user.
- [ ] Confirm authentication and deployment approach.
- [ ] Inspect existing repository files before creating application code.
- [ ] Agree coding standards and branch strategy.

## Phase 1 — Foundation
- [ ] Initialize Laravel backend.
- [ ] Initialize Vue 3 frontend.
- [ ] Configure MySQL and environment variables.
- [ ] Configure Tailwind CSS and Axios.
- [ ] Configure Sanctum using the selected deployment pattern.
- [ ] Add health check and basic automated tests.

## Phase 2 — Authentication and ownership
- [ ] Register/login/logout.
- [ ] Current-user endpoint.
- [ ] Password reset.
- [ ] Authorization policies and ownership tests.

## Phase 3 — Portfolio management
- [ ] Portfolio CRUD.
- [ ] Profile section.
- [ ] Skills CRUD.
- [ ] Projects CRUD.
- [ ] Experience and education CRUD.
- [ ] Certificates and social links.
- [ ] Upload handling and validation.

## Phase 4 — Public portfolio
- [ ] Unique slug.
- [ ] Draft/publish/unpublish workflow.
- [ ] Public API endpoint.
- [ ] Responsive public template.
- [ ] Preview and visibility checks.

## Phase 5 — Quality and release
- [ ] Security review.
- [ ] Automated tests.
- [ ] Accessibility and responsive checks.
- [ ] Error handling and logging.
- [ ] Deployment plan and backup strategy.

## Task workflow
Each task should include:
- Objective
- Scope and exclusions
- Dependencies
- Acceptance criteria
- Files likely affected
- Tests required

Claude should report completed work, changed files, tests run, test results, risks, and documentation updates.
