# Database Schema

Status: Conceptual starting point only. Not approved migrations or final schema.

## 1. Core entities (proposed)
- `users`: authentication identity and account information.
- `portfolios`: portfolio owner, slug, title, status, theme/settings.
- `skills`: skills belonging to a portfolio.
- `projects`: project entries belonging to a portfolio.
- `experiences`: work history belonging to a portfolio.
- `educations`: education entries belonging to a portfolio.
- `certificates`: certificates belonging to a portfolio.
- `social_links`: external profile links belonging to a portfolio.
- `contact_messages`: visitor messages, only if contact form is approved.
- `media` or an equivalent upload reference: optional, depending on Laravel storage design.

## 2. Relationship proposal
- User has one portfolio (Portfolio belongs to one user  portfolios.user_id: - Foreign key to users.id - UNIQUE constraint - NOT NULL).
- Portfolio belongs to user.
- Portfolio has many skills, projects, experiences, educations, certificates, and social links.
- Portfolio may have many contact messages if the contact feature is approved.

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
Every portfolio-owned record must be accessed through an authorized portfolio relationship. Backend authorization must prevent one user from accessing another user's records, including by guessing IDs.

## 5. Pending schema questions
- One or multiple portfolios per user?
- Soft deletes required?
- Which fields are public by default?
- Do skills need categories or proficiency levels?
- Should project technologies be a JSON field or normalized relation?
- How should image/media records be modeled?
- Should section ordering and section visibility be stored in a separate table or portfolio settings?

Do not create production migrations from this conceptual document until the owner approves the schema.
