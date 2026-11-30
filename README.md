# Institute for Artificial Psychology — website

Production website for the Institute for Artificial Psychology (IAP): an editorial, light-themed, typography-only
site that presents artificial psychology as a research proposition, not as a finished science or a product.

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** one hand-written design-system stylesheet (`app/globals.css`) with CSS custom properties — no Tailwind,
  no CSS-in-JS, no UI library
- **Fonts:** Newsreader (headlines) and Inter (body), self-hosted through `@fontsource-variable` — no requests to
  Google Fonts at runtime or build time
- **Rendering:** every page is statically prerendered; only three small client components ship JavaScript
  (header menu, research architecture, discovery cycle)
- **Hosting:** Vercel-ready; can also be exported as static files

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks and lints) |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run check-links` | Crawl a running server and verify every internal link and anchor (`BASE_URL=http://localhost:3000`) |
| `STATIC_EXPORT=1 npm run build` | Fully static copy in `./out` (no redirects or custom headers in this mode) |

Requires Node.js 18.18 or newer (developed on Node 22).

## Environment variables

Copy `.env.example` to `.env.local` for local work, and set the same variables in Vercel → Project → Settings →
Environment Variables. Both are optional.

| Variable | Effect when set | Behaviour when unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origin for canonical URLs, sitemap, Open Graph and structured data (e.g. `https://example.org`, no trailing slash). `robots.txt` allows indexing. | Falls back to the Vercel deployment URL (or localhost). **No canonical tags are emitted and `robots.txt` disallows all crawling**, so preview deployments are not indexed. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact page and privacy page show this address with `mailto:` links per enquiry topic. | Contact page states that no public contact channel has been configured yet. No form is shown. |

Because these are `NEXT_PUBLIC_*` values, they are inlined at build time — redeploy after changing them.

## Project structure

```
app/                       Routes (one folder per URL) + layout, sitemap, robots, OG image, icon
  globals.css              Design system: tokens, type scale, layout, components, diagrams
  research/[slug]/         Six discipline pages, generated from content/disciplines.ts
components/
  Header, Footer, Wordmark, PageHeader (with breadcrumbs + BreadcrumbList JSON-LD), Section, Status, JsonLd
  diagrams/
    ConceptModel           Hero conceptual model (static SVG)
    InstitutionalArchitecture  Science → Institution → Research Engine → Application
    ResearchArchitecture   Five-layer framework with selectable agents (client; ARIA tabs)
    DiscoveryCycle         Six-stage cycle around the knowledge repository (client; keyboard + mobile text version)
    Lifecycle              AI development lifecycle with the proposed behavioral layer
    Chain                  Linear concept chains (methodology, theory of change)
    GeneralScience         Toward a General Science of Intelligent Behavior (SVG ≥720px; HTML version below)
    SystemClasses          Four classes of artificial systems + complexity dimensions (not a hierarchy)
    ConstructTable         Biological constructs → artificial research questions (all hypotheses)
    EvidenceLadder         Hypothesis → planned → observed → replicated → validated, with current stage
    ScienceCycle           Continuous scientific feedback process across the four dimensions
content/                   All scientific copy as typed data — edit here, not in components
  disciplines.ts           Six proposed research disciplines
  framework.ts             Framework layers, 11 proposed agents, 6 cycle stages
  program.ts               Artificial Behavioral Dynamics, Experiment 001, 18-month timeline
  institute.ts             Institutional dimensions, governance + methodology principles, chains
  publications.ts          Library: external literature + IAP publication categories
  foundations.ts           Definition, levels of ambition, principles, themes, construct process, method
                           extensions, operational terms, 16 field relationships, verified references
lib/
  site.ts                  Site name, navigation, environment-driven URLs
  metadata.ts              Per-page title/description/canonical/Open Graph helper
  routes.ts                Every public route (feeds the sitemap)
scripts/check-links.mjs    Internal link + anchor checker
```

## Routes

Primary: `/`, `/about`, `/research`, `/research-framework`, `/methodology`, `/publications`, `/partnerships`

Secondary: `/founding-thesis`, `/scientific-foundations`, `/research/artificial-cognitive-psychology`, `/research/artificial-developmental-psychology`,
`/research/artificial-social-psychology`, `/research/artificial-behavioral-pathology`,
`/research/embodied-artificial-psychology`, `/research/applied-artificial-psychology`,
`/research/artificial-behavioral-dynamics`, `/research/experiments/001`, `/ai-safety`, `/applied-research`, `/contact`,
`/privacy`

Generated: `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`

Redirects (in `next.config.ts`): `/framework`, `/thesis`, `/foundations`, `/safety`, `/research/experiment-001`, `/favicon.ico`. If this
site replaces an earlier one, add its old URLs there.

## Content maintenance

All substantive copy for disciplines, agents, cycle stages, experiments, timeline, principles and publications lives in
`content/*.ts`. Page-level narrative (e.g. the About essay) lives in the page file. Editorial rules that apply to every
edit:

1. **Label maturity.** Use `<Status kind="proposed" />` (or `conceptual`, `planned`, `external`) for anything not yet
   real. Programs, agents, experiments and Behavioral Intelligence are all *proposed*.
2. **Never invent** researchers, advisors, affiliations, funders, partners, publications, datasets, sample sizes or
   results. People and relationships appear only once formally confirmed.
3. **External ≠ affiliated.** External literature goes in `publications.ts` with `kind: "external"`; the page states
   that citation implies no endorsement or affiliation.
4. **Hypotheses are hypotheses.** Pair claims with competing explanations; treat negative results as results.
5. **No anthropomorphism.** Psychological terms are operational and must earn their place.
6. **No marketing vocabulary** (revolutionary, cutting-edge, game-changing, unlocking, transforming…).

### Adding a reference to Scientific Foundations

Add it to `references` in `content/foundations.ts` only after checking the DOI against its registry record
(`https://api.crossref.org/works/<doi>`, or DataCite for arXiv). Reference it by `id` from a field in `fields`.

### Adding a publication

Add an entry to `publications` in `content/publications.ts`. For IAP-authored work choose the right `kind`
(`working-paper`, `research-proposal`, `experimental-protocol`, `preregistration`, `replication-report`,
`negative-result`, `peer-reviewed`); the Publications page groups and counts them automatically. Verify the DOI and
citation against the publisher before adding.

### Adding confirmed people

Replace the "Leadership and advisors" section in `app/about/page.tsx`. Only add people who have formally agreed to be
listed, and only titles and affiliations they have confirmed. Do not add them to structured data unless confirmed.

### Adding a route

Create `app/<route>/page.tsx`, export `metadata` via `pageMetadata()`, use `PageHeader` with `crumbs`, and add the
path to `lib/routes.ts` so it appears in the sitemap.

## Deployment (GitHub + Vercel)

1. Create a GitHub repository and push:
   ```bash
   git remote add origin git@github.com:<owner>/<repo>.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: Next.js. Defaults are correct
   (build `next build`, output `.next`, install `npm install`).
3. Optionally set `NEXT_PUBLIC_CONTACT_EMAIL`. Leave `NEXT_PUBLIC_SITE_URL` unset until the domain exists.
4. Deploy. Each push to `main` deploys to production; pull requests get preview URLs.

### Domain configuration (once registered)

1. Vercel → Project → Settings → Domains → add the apex domain and `www`; choose one as primary and redirect the other.
2. At the registrar, create the DNS records Vercel shows (typically an `A` record for the apex and a `CNAME` for `www`),
   or delegate nameservers to Vercel.
3. Set `NEXT_PUBLIC_SITE_URL=https://<domain>` for the Production environment and redeploy. This enables canonical
   URLs, opens `robots.txt` to crawlers and points the sitemap at the real domain.
4. Submit `https://<domain>/sitemap.xml` to search consoles.

The institutional domain has **not** been assumed anywhere in the code.

## Design system notes

- Palette: `#FAF9F5` ground, `#F0F1EB` alternate sections, `#252B28` ink, `#294C40` institutional green,
  `#647D70` secondary green (strokes/large text only), `#A58B62` bronze (strokes/borders only), `#D8DCD3` rules.
  Two darker derivatives (`--ink-muted #4A5650`, `--bronze-ink #7A6340`) exist so small text meets WCAG AA.
- No dark sections, no gradients, no glassmorphism, no stock imagery, no logo mark. The wordmark is text.
  The browser-tab icon is a plain green square (no symbol) so browsers do not log a missing-favicon error; remove
  `app/icon.svg` if even that is unwanted.
- Reduced motion is respected globally; focus outlines are visible on every interactive element.

## Stylesheet reliability

CSS is imported once in `app/layout.tsx` and emitted by Next.js as a hashed file under `/_next/static/css/`, linked
from every page's `<head>` in both development and production. Fonts are bundled the same way. There are no relative
asset paths that depend on the page URL, so stylesheets load on nested routes. Opening a built HTML file directly
from disk (file://) will not load `/_next/...` assets — use `npm start`, a Vercel preview, or serve `./out` from a web
server root after a static export.

See `TESTING.md` for the latest verification report.
