# Project Context

## 1. Project identity
- Name: MyPortfolio
- Type: Multi-user dynamic portfolio builder
- Repository: `https://github.com/vannak-chan884/myportfolio-project`
- Repository visibility: Private
- Current repository state reported by owner: README exists; implementation status not yet confirmed.
- Status: Planning / requirements discovery

## 2. Vision
Build a platform where each registered user can create and manage a personal professional portfolio without editing source code. Users should be able to add, edit, reorder, hide, and publish their own portfolio content.

## 3. Primary users
- Visitor: views publicly published portfolios.
- Registered user: manages their own portfolio and account.
- Platform administrator: manages platform-level users, moderation, and settings (scope to be confirmed).

## 4. Proposed technology
- Frontend: Vue.js 3 with Composition API
- Backend: Laravel REST API
- Database: MySQL
- UI: Tailwind CSS
- Authentication: Laravel Sanctum
- HTTP requests: Axios
- Routing: Vue Router
- State management: Pinia (optional; confirm whether needed)

Do not silently change the stack. Propose alternatives with reasons and wait for owner approval before changing a confirmed decision.

## 5. Core product concept
Each user account owns one or more portfolio records, unless the owner later decides to limit each account to one portfolio. Each portfolio has a public slug/URL and structured content such as profile, skills, projects, experience, education, certificates, social links, and contact details.

The exact portfolio count, visibility rules, templates, and publishing workflow remain open decisions.

## 6. Collaboration roles
### ChatGPT — analyst and reviewer
- Clarify requirements and user journeys.
- Propose architecture, data model, API contracts, and security controls.
- Identify edge cases and acceptance criteria.
- Review Claude's implementation reports and relevant code.
- Highlight conflicts with approved decisions.

### Claude — implementation assistant
- Inspect repository and documentation before coding.
- Implement only agreed requirements.
- Add migrations, models, controllers, requests, policies, routes, frontend components, and tests as appropriate.
- Report changed files, tests, risks, and outstanding work.
- Update documentation when implementation changes project behavior.

### Project owner
- Makes final product and technical decisions.
- Reviews and tests work.
- Approves scope changes and merges.

## 7. Working principles
1. This repository is the source of truth.
2. Never invent requirements, credentials, or existing implementation details.
3. Mark assumptions and unresolved questions explicitly.
4. Prefer small, reviewable tasks.
5. Security and tenant data isolation are mandatory.
6. Do not store secrets, API keys, passwords, tokens, or real user personal data in Git.
7. Do not claim a task is complete unless implementation and tests have been checked.
