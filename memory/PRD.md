# Blandi Land — Product Requirements

## What this is
A production marketing website for **Blandi Land**, a real landscaping and
property-maintenance business operating in Etobicoke, Toronto. It began life as
a Grade 12 school project for a fictional company ("The Lawn Barber", Hamilton)
and has been converted into a real site for a real owner.

**This is not a demo.** Nothing on the site may be invented: no services,
statistics, team members, reviews, partnerships, certifications, prices,
insurance claims or social links unless the owner supplied them. If a detail is
missing it is left out, not filled in.

## Stack
- React 19 SPA (CRA), Tailwind, shadcn/ui, framer-motion, lenis
- FastAPI + MongoDB (`contact_messages`)
- Endpoints: `GET /api/health`, `POST /api/contact`, `GET /api/contact`

## Brand rules
- Palette: ink `#242823`, forest `#476932`, forest-deep `#1F2E16`,
  leaf `#B3C97F`, paper `#FCFCFA`, stone `#F1F2ED`, line `#E2E4DD`
- The logo wordmark is `#242823` and may ONLY sit on a light ground
  (`#FCFCFA` / `#F1F2ED`). Never inverted, never recoloured.
- Contact: `blandilandsscaping@gmail.com`, `(437) 922-8301`,
  Instagram `@blandi_land` (the only social account).
- Response-time promise everywhere: **two business days**.

## Pages (7)
`/` Home · `/about` · `/services` · `/gallery` · `/strategic-plan`
("Where we're headed") · `/careers` · `/contact`
`/community` and any unknown path redirect to `/`.

## Performance contract
Target: LCP < 2.5s at 1.5 Mbps / 150 ms RTT / 4× CPU / 390×844, page < 1 MB.

The hero photo is rendered from a static layer **outside `#root`**
(`#hero-photo` in `public/index.html`). React renders an empty
`.hero-photo-slot` in its place. This is deliberate:
- the photo is discovered while the HTML is still parsing (~200 ms),
- the element is never destroyed/re-created, so it is fetched exactly once
  (the preview proxy sends `cache-control: no-store`, so any element churn
  causes a refetch),
- first paint does not wait on the JS bundle.

Geometry contract: `--chrome-h`, `--hero-pad-t`, `--hero-img-h` are declared in
both `public/index.html` (inline `<style>`) and `src/index.css` and must stay
identical. Do **not** add `<link rel="preload">` for the hero and do **not**
render an `<img>` in the React hero — either one double-fetches it.

Measured (production build, throttled profile above, 2026-06):
FCP 692–992 ms · **LCP 1952 ms** · CLS 0 · 466 KB initial weight ·
hero request starts at 198 ms · hero 794w file 175.6 KB.

## Backlog
### P0
- Nothing open.

### P1
- **Domain**: every canonical / `og:url` / `og:image` is `SITE_DOMAIN_HERE`.
  Replace globally once the owner registers a domain.
- **Real reviews**: `src/components/Reviews.jsx` is parked and unrendered.
  Drop real Google reviews into `REVIEWS` and render it on Home. No
  `schema.org` Review / AggregateRating markup until the ratings are real.
- **Claims still needing the owner's word** (see CHANGELOG for what was cut):
  - Contact page service-area neighbourhood list (14 named areas) — sourced?
  - Services: "Lawn overseeding … From $350." — the only price on the site.
  - Whether the crew is insured / uniformed / trained (cut from About; goes
    back verbatim only if confirmed).
  - "Family-rooted" (cut, cheap to restore).
  - A real founding story for About, if he wants one.

### P2
- Crew photo (the "crew with a loaded bin" shot) for the Gallery.
- Leadership page can return **only** with real named bios, with consent from
  anyone pictured or named. Do not reconstruct it from the old content.
