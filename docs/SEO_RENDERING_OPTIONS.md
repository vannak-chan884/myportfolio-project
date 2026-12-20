# SEO Rendering Options — Comparison and Recommendation

Status: DECIDED 2026-12-20 — Option E (see section 8). The owner delegated the choice to Claude; it can be overruled in PR review. Nothing is installed.
Date: 2026-12-20

## 1. Context
- D-005 (APPROVED): public portfolio pages must be SEO-friendly (metadata, canonical URLs, Open Graph, sitemap, robots.txt, structured data).
- D-001 (APPROVED 2026-12-20): Vue 3 (Composition API), Laravel REST API, MySQL, Tailwind, Sanctum, Axios.
- D-008 (APPROVED 2026-12-20): Sanctum cookie-based SPA authentication, frontend and API on the same domain.
- Public portfolio content is user-generated and created at runtime. Pages are not known at build time.
- Hosting and deployment are still undecided. This matters for the options below.

## 2. Why plain client-side rendering is not enough
- A client-rendered Vue SPA sends a near-empty HTML shell. Google can render JavaScript, but Bing, AI assistants and social link previews often cannot, so Open Graph previews and non-Google indexing are at risk.
- Google advises that server-side rendering or pre-rendering remains a good idea because it is faster for users and crawlers and not every bot runs JavaScript.
- Dynamic rendering (serving bots a different pre-rendered version) is described by Google as a workaround, not a long-term solution. It is excluded from this comparison.

## 3. Evaluation criteria
1. SEO coverage (all crawlers, social previews, structured data).
2. Fit with approved stack and architecture (Vue 3, Laravel REST API, Sanctum same-domain cookies).
3. Handling of runtime-created pages.
4. Hosting and operations impact.
5. Complexity and maintenance.
6. One template for preview and public view.

## 4. Options

### Option A — Plain Vue SPA, no SEO measures
- Keeps the approved architecture unchanged.
- Fails the SEO requirement for non-JS crawlers and link previews. **Not recommended.**

### Option B — Build-time prerendering (for example vite-ssg)
- Renders static HTML at build time. Fits only routes known ahead of time, and needs a rebuild when content changes.
- User portfolios are created at runtime, so this does not work for them. It could cover the landing page only.
- **Not suitable for portfolio pages.**

### Option C — Nuxt (SSR / hybrid rendering) as the Vue frontend, Laravel stays a REST API
- Vue 3 components and the Laravel REST API contract are kept. Nuxt is a framework on top of Vue, so this is an addition to the approved stack and needs an explicit decision.
- Per-route rendering: public portfolio pages server-rendered (with caching possible), dashboard and admin as client-rendered SPA routes.
- Built-in support for metadata, and community modules exist for sitemap, robots and structured data (to be verified when chosen).
- Cons: a Node.js server is required in production; SSR with Sanctum cookies needs careful cookie forwarding and CORS/CSRF setup on the same domain; a new framework to learn and maintain; version currency must be checked at setup time (a source dated Nov 2026 reports Nuxt 4.6 as the current stable line and Nuxt 3 end-of-life on 31 Jul 2026).

### Option D — Inertia.js with Vue SSR on Laravel
- Vue 3 is kept, but Inertia replaces the REST API + Axios SPA model with server-driven page props. That conflicts with the approved "Laravel REST API" architecture and the API documentation.
- Inertia SSR needs a Node.js process (documented requirement: Node 22 or higher for the current version).
- **Largest deviation from the approved architecture.** Not recommended unless the owner wants to redesign around Inertia.

### Option E — Laravel serves public pages as server-rendered Blade; Vue SPA for dashboard and admin
- Laravel renders the public portfolio HTML, metadata, Open Graph, structured data, sitemap and robots.txt directly. No Node server. Best crawler coverage with the simplest operations.
- Keeps Laravel REST API and Vue SPA for private areas.
- Cons: the public template exists in Blade, while the editor preview is in Vue, so two renderings can drift; future theme/template features cost double; the architecture doc currently has Vue rendering the public page, so this changes it.

### Option F — Hybrid shell: Laravel injects metadata only; body still client-rendered
- Gets titles, canonical and Open Graph tags into the initial HTML at low cost. Body content stays JavaScript-rendered, so non-JS crawlers still miss content.
- Acceptable as an interim step, but only partially meets D-005.

## 5. Comparison
| Criterion | A SPA | B Prerender | C Nuxt | D Inertia SSR | E Blade public | F Meta injection |
|---|---|---|---|---|---|---|
| SEO / link previews | Weak | Strong (static pages only) | Strong | Strong | Strong | Partial |
| Runtime user pages | Yes | **No** | Yes | Yes | Yes | Yes |
| Keeps approved architecture | Yes | Yes | Mostly (adds Nuxt) | **No** (replaces REST/Axios model) | Mostly (public page moves to Blade) | Yes |
| Needs Node in production | No | Build only | **Yes** | **Yes** | No | No |
| Sanctum same-domain cookies | Simple | Simple | More setup | Native | Native | Simple |
| One template for preview and public | Yes | Yes | Yes | Yes | **No** | Yes |
| Complexity | Low | Low | Medium–High | Medium–High | Medium | Low |

## 6. Recommendation (for owner review)
- **Primary: Option C (Nuxt hybrid)**, if the production host can run a Node.js server. It meets D-005 fully, keeps Vue components, keeps the REST API and one template for preview and public view.
- **Fallback: Option E (Blade public pages)**, if the host is PHP-only or you want the lowest operational cost. It gives good SEO with no Node process, at the cost of maintaining a second template.
- Not recommended: A, B, D (and dynamic rendering).
- The choice depends on **hosting**, which is undecided. Choosing C would amend D-001 by adding Nuxt, and requires your explicit approval, plus a proof-of-concept task covering Sanctum cookie handling under SSR before committing.

## 7. Decisions needed from the owner
1. Which option (C or E, or another)?
2. Where will the app be hosted (can it run Node.js)?
3. Are social link previews and non-Google crawlers a priority (assumed yes from the SEO requirement)?

## 8. Decision (2026-12-20)
- Chosen: **Option E**, Laravel server-rendered public pages (Blade); Vue SPA for auth, dashboard, editor and admin.
- Reason: hosting is undecided, E needs no Node.js process and works on any PHP host, keeps the approved stack unchanged, and gives full crawler and link-preview coverage.
- Mitigation for the template-drift risk: editor preview opens an owner-only server-rendered draft page using the same template.
- Revisit if Node.js hosting is confirmed and richer interactive public templates are needed (Option C would then be reconsidered via a new decision).
- Recorded as D-005a in `DECISIONS.md`.

## Sources
- Google Search Central, JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google Search Central, Dynamic rendering as a workaround: https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering
- Nuxt SEO, prerendering a Vue SPA: https://nuxtseo.com/learn-seo/vue/spa/prerendering
- Inertia.js SSR documentation: https://inertiajs.com/docs/v3/advanced/server-side-rendering
- Monterail, Nuxt version status (Nov 2026): https://www.monterail.com/blog/why-choose-nuxt-for-your-project
- DYNO Mapper, JavaScript and SEO: https://dynomapper.com/blog/search-engine-optimization/javascript-js-and-search-engine-optimization-seo/
