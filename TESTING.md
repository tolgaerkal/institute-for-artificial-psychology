# Testing and validation report

## Update — 29 November 2026 (institutional evolution)

All checks re-run against the production build (`npm run build && npm start`).

| Check | Result |
| --- | --- |
| Production build | Pass — 28 static outputs (adds `/scientific-foundations`) |
| TypeScript / ESLint | Pass, 0 errors, 0 warnings |
| Internal links and anchors (`check-links`) | 21 pages, 82 anchors, 0 failures |
| `/foundations` redirect | 308 → `/scientific-foundations` |
| Sitemap | 21 URLs including `/scientific-foundations` |
| Playwright, 17 routes × 375/390/768/1024/1440 px | No horizontal overflow, one `<h1>` per page, no skipped heading levels, no console errors |
| axe-core (WCAG 2.0–2.2 A/AA + best-practice), 17 routes at 390 and 1440 px | 0 violations |
| Visual review | General Science diagram (SVG ≥720 px, HTML below), system classes, construct table (stacks below 640 px), evidence ladder |
| References | All 25 DOIs on `/scientific-foundations` resolved against Crossref (DataCite for arXiv:1606.06565) on 29 Nov 2026; titles, authors, volumes and pages taken from the registry records |

Not performed: manual screen-reader testing, real-device testing, Lighthouse.

---

## Original report — 28 November 2026

Date: 28 November 2026 · Build: Next.js 15.5, Node 22 · All checks below were actually run against the final
production build (`npm run build && npm start`). Nothing is reported as passing that was not executed.

## Automated checks

| Check | Method | Result |
| --- | --- | --- |
| Production build | `npm run build` | Pass — 27 static outputs (20 pages, 6 via `generateStaticParams`, plus sitemap, robots, OG image, icon) |
| TypeScript | `npm run typecheck` (strict) | Pass, 0 errors |
| Lint | `npm run lint` (next/core-web-vitals + next/typescript) | Pass, 0 warnings |
| Internal links and anchors | `scripts/check-links.mjs` crawl from `/` | 20 pages reached, 22 in-page anchors resolved, 0 failures |
| Generated files | HTTP 200 on `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg` | Pass |
| Redirects | `/framework`, `/thesis`, `/safety`, `/research/experiment-001`, `/favicon.ico` | All 308 to the correct target |
| Unknown route | `/nope` | 404 with custom page |
| Dependency audit | `npm audit --omit=dev` | 0 vulnerabilities (PostCSS pinned via `overrides`) |

## Browser checks (headless Chrome via Playwright)

Every route was loaded at **375, 390, 768, 1024 and 1440 px**.

| Check | Result |
| --- | --- |
| Horizontal overflow (`scrollWidth > clientWidth`) | None on any route at any width |
| Exactly one `<h1>` per page | Pass on all routes |
| Heading levels never skip | Pass on all routes |
| Unique `<title>` and meta description per page | Pass (20 unique each) |
| Browser console errors / page errors | None after adding the tab icon (an initial `/favicon.ico` 404 was found and fixed) |
| Stylesheet loading | One hashed stylesheet under `/_next/static/css/` loads on every page, including nested routes |
| Fonts | `document.fonts.check` true for Newsreader Variable and Inter Variable; served locally |
| Body background | `rgb(250, 249, 245)` (#FAF9F5) |

## Accessibility

| Check | Result |
| --- | --- |
| axe-core 4 (WCAG 2.0/2.1/2.2 A + AA rules + best-practice), 16 representative routes at 1440 px and 390 px | **0 violations** |
| First Tab press | Focuses the visible "Skip to main content" link |
| Research architecture agents | ARIA tabs pattern; Arrow keys move selection *and* focus (verified: 2× ArrowDown → "Cognitive Research Agent", panel updates) |
| Discovery cycle | Stages are focusable buttons; Enter selects (verified "Analyze"), Arrow keys move selection and focus (verified → "Challenge"); detail panel is `aria-live` |
| Discovery cycle alternative | Below 640 px a full text version (expandable stages) replaces the diagram; above 640 px a "Read the full cycle as text" disclosure is provided |
| Mobile navigation | Toggle exposes `aria-expanded`; 7 links; closes after navigation and on Escape |
| Mobile agent selection | Tapping an agent scrolls its specification into view below the sticky header |
| SVG diagrams | `role="img"` with `<title>`/`<desc>`, or semantic HTML lists; every figure has a caption |
| Reduced motion | Global `prefers-reduced-motion` rule disables transitions and smooth scrolling |

Not performed: manual screen-reader testing (VoiceOver/NVDA), real-device testing, and Lighthouse performance scoring.
These are recommended before launch.

## SEO verification

- Without `NEXT_PUBLIC_SITE_URL`: no canonical tags; `robots.txt` = `Disallow: /` (prevents preview indexing).
- With `NEXT_PUBLIC_SITE_URL=https://example.org` (test build): `<link rel="canonical" href="https://example.org/about">`,
  `robots.txt` allows crawling and points to `https://example.org/sitemap.xml`.
- Open Graph and Twitter metadata on every page; Organization + WebSite JSON-LD site-wide; BreadcrumbList on all
  inner pages; Article on the founding thesis and Experiment 001; ScholarlyArticle for the external reference.
  Structured data contains no credentials, people or affiliations.

## External reference verification

Hagendorff, T., Dasgupta, I., Binz, M., Chan, S. C. Y., Lampinen, A., Wang, J. X., Akata, Z., & Schulz, E. (2026).
*Machine psychology for language models*. Science Advances 12(44), eaec1912, published 28 Oct 2026, open access —
confirmed against the Science Advances table of contents, the science.org article page and PubMed Central
(PMC13718702). The summary on `/publications` was written from the PMC full text. The doi.org link itself could not be
fetched from the build environment (publisher blocks automated requests); its target was confirmed through the
sources above.

## Content review

Every page was reviewed for: invented people, affiliations, funders or partners (none); invented results, datasets,
sample sizes or statistics (none — Experiment 001 is labelled proposed, not preregistered, no data); product claims
(Behavioral Intelligence labelled "Not an available product", no pricing or demos); consciousness/sentience claims
(explicitly disclaimed); "pathology" clarified as an investigative, non-clinical concept; marketing vocabulary (none).
Project Tailwind, Coefficient Giving and other organizations are not mentioned anywhere.
