# Admin Permissions and Account Status — Proposal

Status: APPROVED as D-009 on 2026-12-20 (owner accepted all recommendations except email verification, which remains open). Required by D-006 before any admin implementation.
Date: 2026-12-20

## 1. Scope
D-006 approved four admin areas for MVP: Dashboard Overview, User Management, Portfolio Management, Account Status Management. This document proposes who may do what. Anything not listed is out of scope for MVP.

## 2. Roles (proposed)
| Role | Description |
|---|---|
| Visitor | Not signed in. Views published portfolios only. |
| User | Registered account. Manages only their own portfolio. |
| Admin | Platform administrator. Backend-enforced access to the admin area. |

Open question: a separate super-admin tier. Recommendation: **not in MVP**; a single Admin role keeps permissions simple.

### Role storage (recommendation)
A simple `role` value on `users` (for example `user` / `admin`) with a Laravel policy/gate check. No roles package for MVP. Revisit if more roles are needed.

### How admins are created (recommendation)
Not through public registration. Created by a seeder or an artisan command, and promoted or demoted only by another admin. Never assignable through user-supplied input.

## 3. Account status (proposed)
| Status | Meaning | Can log in | Public portfolio |
|---|---|---|---|
| `active` | Normal account | Yes | Visible if published |
| `suspended` | Disabled by an admin | No (existing sessions/tokens invalidated) | Hidden: not served, excluded from sitemap |

- Portfolio `draft`/`published` state is preserved while suspended, so reactivation restores the previous state.
- Optional later status for email verification (`pending`), only if email verification becomes required (open question).
- Account deletion is a separate decision (deletion policy not approved). Not part of this proposal.
- Suspension must not delete or modify user content.

## 4. Permission matrix (proposed)
Legend: Y = allowed, N = denied, Own = only own data.

| Action | Visitor | User | Admin |
|---|---|---|---|
| View published portfolio | Y | Y | Y |
| View draft/unpublished portfolio (public URL) | N | N | N |
| Preview own draft | N | Own | Own |
| Create/edit/publish/unpublish own portfolio | N | Own | Own (as a user) |
| Access another user's private portfolio data as the owner | N | N | N |
| View admin dashboard overview (aggregate counts) | N | N | Y |
| List/search users (name, email, status, created date) | N | N | Y |
| View a user's account details | N | N | Y |
| Suspend / reactivate a user | N | N | Y (not self, not other admins) |
| List/search portfolios, view status | N | N | Y |
| View a portfolio's content for review | N | N | Y (read-only) |
| Unpublish a portfolio (moderation) | N | N | Y |
| Edit a user's portfolio content | N | N | N |
| Edit a user's profile or password | N | N | N |
| Delete a user or portfolio | N | N | N (pending deletion policy) |
| Promote/demote admins | N | N | Y via controlled process only (see section 2) |

Rationale for "no editing user content": admins moderate (unpublish, suspend) but do not impersonate or alter a user's own words. This is a recommendation for the owner to confirm.

## 5. Safeguards (proposed)
- All admin endpoints under a dedicated prefix (for example `/api/v1/admin`) behind authentication plus an admin authorization check on the backend. UI hiding is never enough.
- An admin cannot suspend themselves, and the last active admin cannot be suspended or demoted.
- Admin actions that change state (suspend, reactivate, unpublish) should be recorded. Recommendation: a minimal audit log (who, action, target, time) from the start, because adding it later loses history. This adds one table and is the owner's call.
- Admin lists must be paginated. Admin responses expose only the fields needed (no password hashes, tokens, or secrets).
- Rate limiting applies to admin login like any other login.
- Tests: every admin endpoint is tested for denial of visitor and normal user, and for the safeguards above.

## 6. Dashboard Overview content (proposed)
Aggregate figures derived from existing tables, no new tables needed: total users, active vs suspended users, portfolios by state (draft/published), recent registrations. Exact widgets to be confirmed.

## 7. Decisions (approved 2026-12-20 unless noted)
Items 1 to 6 approved as recommended. Item 7 remains open.

1. Approve the three roles and single Admin role (no super-admin in MVP)?
2. Approve `role` column on `users` for storage?
3. Approve statuses `active` and `suspended`, and that suspension hides the portfolio and blocks login?
4. Approve admins being read-only on user content, able to unpublish and suspend?
5. Admin audit log in MVP (adds a table)? Recommended: yes.
6. Confirm that deletion of users/portfolios is excluded from admin MVP until a deletion policy is approved.
7. Is email verification required (would add a `pending` status)?
