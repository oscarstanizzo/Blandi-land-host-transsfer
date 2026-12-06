# Changelog

## 2026-12-06 — Hardscaping, Google reviews row, project preview

- **New service: Hardscaping** (13th card on Services, with a "See how we build
  it" link to a new `#hardscaping` section: four steps, the clip, "Add
  hardscaping to your quote" mailto, link to the gallery). No set price: the
  owner prices it per job, "priced in your quote".
- **Stats**: 100+ → **250+** clients, 12 → **13** services (Home and the static
  shell in `public/index.html`). "Twelve services" → "Thirteen services",
  "See all 13 services". Hero line and meta description mention hardscaping.
- **Home: Project preview** (`components/ProjectPreview.jsx`) under the
  featured project (which is unchanged): the first hardscape clip plus two
  photos of the finished slab patio.
- **Reviews**: 11 real Google reviews, verbatim, names shortened to first name +
  last initial, shown in a sideways scrolling row (arrows, swipe, mouse drag,
  arrow keys, "Read more" on long ones). "21 Google reviews" per the owner.
- **Gallery**: new Hardscaping group first (clip + 2 photos, `#hardscaping`).
- **Video** `photos/hardscape-first-project.mp4`: self-hosted copy of the
  Instagram reel, trimmed, 540px, sound removed (the reel's music is not ours).
  Plays muted on its own only while on screen; pause button; reduced-motion
  visitors get the poster and press play.
- Photos have EXIF/GPS stripped. `-2000.jpg` variants are copies of `-1400`
  (source is only 1122px wide), matching how other short photos are mapped.
- `Layout.jsx`: links with a `#section` now land on that section (they used to
  always jump to the top of the page).

## 2026-06-23 — Invented content removed, real project photos added, LCP fixed

### Pages
- **Deleted** "Leadership & Community" (`Community.jsx`, route, desktop nav,
  mobile menu, footer column). Nothing true had ever been supplied for it.
  `/community` now redirects to `/`, as does any unknown path.
- **Strategic Plan → "Where we're headed"** (`/strategic-plan` kept). SWOT grid,
  SMART goal, KPIs, revenue/retention targets, objectives and "community
  partnerships" all deleted. Replaced with the owner's four points verbatim.
- **Careers** cut to one sentence + the email address. Removed 3 fabricated job
  listings, all salary figures, benefits lists, training/advancement claims and
  the invented "Why Work With Us" section. It does not claim the business is
  hiring, nor that it isn't. *There was never an application form* — the page
  only ever had a link to /contact and a mailto, so no applicant data was
  being collected anywhere.
- **About** rewritten: mission statement, vision statement, the five-value grid
  ("uniformed, **insured**, and trained crews"), "family-rooted", "native plant
  choices" and the Lawn-Barber founding story ("polished as a barber's
  haircut") all cut. Now a plain intro paragraph plus the owner's three points.
  Disposal reworded to "We clear it and haul it away, so you're not left with a
  pile."
- **Home**: placeholder reviews section removed from the page (component parked,
  not deleted, in `components/Reviews.jsx`). Scrolling service marquee removed.
  "Usually replied to within a day" → "two business days" so Home and the
  contact form promise the same thing. "Fair, up-front pricing" replaced with
  the owner's own wording. "Serving Etobicoke and West Toronto" → "Serving
  Etobicoke" (he said Etobicoke, for now). "the crew you see in the photos on
  this site" → "the same crew, start to finish" (there are no crew photos yet).
- Every remaining stock Unsplash/Pexels hero image replaced with a real client
  photo (About, Careers, Where we're headed).
- Checked for fake review markup: **no** `aggregateRating`, `reviewCount`,
  `ratingValue` or `@type: Review` anywhere. The site carries no JSON-LD at all.

### New real assets
- **Featured project** section on Home (`components/FeaturedProject.jsx`): the
  owner's most notable job to date — a 3.7 s muted looping clip of the yard
  before any work (MOV → MP4, 617 KB, lazy-loaded on intersection with a
  poster) plus four photos labelled Before / During / After. Captions describe
  only what is visible in each frame.
- 9 further owner photos (HEIC → progressive JPEG, q72, 4 widths each) added to
  the Gallery, including a genuine front-foundation-bed before/after pair.
  Gallery is now 6 groups / 20 photos, all real.
- Hero photo re-pulled from the owner's re-encode: 794w variant is now
  **175.6 KB**, down from 238 KB. Pixel dimensions unchanged, so the srcset
  descriptors (476/794/1111/1588w) are untouched.

### Performance
- Step 1 (preload from the static shell) worked as predicted: the hero request
  moved from ~2.1 s to **193 ms**, single request, no "preloaded but not used"
  warning. But LCP only fell to 2760 ms and FCP was identical to it — first
  paint, not the image, was the constraint.
- Step 2: the hero `<img>` was hoisted **out of `#root`** into an absolutely
  positioned layer, with a text-only static shell inside `#root` for early
  paint. The `<link rel=preload>` was then removed because it double-fetched
  the photo (the preview proxy sends `cache-control: no-store`).
- Result on the same profile (1.5 Mbps / 150 ms / 4× CPU / 390×844, production
  build): **FCP 692–992 ms, LCP 1952 ms, CLS 0, 466 KB**, hero request starts
  at 198 ms.

### Craft
- framer-motion scroll reveals, numbered manifesto chapters on About and Where
  we're headed, clipped photo frames with a slow spotlight sweep, sheen on the
  primary CTAs, grain over the dark grounds, CSS masked line-by-line hero
  reveal that runs *before* hydration, lenis momentum scrolling (disabled under
  `prefers-reduced-motion`).

### Fixes from test round 2 (`/app/test_reports/iteration_2.json`)
- `fetchpriority` → `fetchPriority` in `ResponsiveImage.jsx` (React was
  dropping the attribute and logging an error on every page).
- The hero photo layer is hidden while the mobile menu is open, so it can't
  drift out from under `.hero-photo-slot`.
- Gallery flat index built once instead of an O(n²) `findIndex` per thumbnail.

## 2026-06-23 (later) — pricing, first real review, city-wide positioning

- **Removed the only price on the site** ("Lawn overseeding … From $350"). Quotes
  cover it. `grep '$'` on /services now returns nothing.
- **First real review is live** on Home: Larissa, Google review, quoted verbatim —
  "Noah was a wonderful and respectful worker. He did a fantastic job!!"
  `components/Reviews.jsx` renders again and scales to more entries.
  **Fabricated reviews were requested and declined** — misleading
  representation under the Competition Act s.74.01 and a Google policy
  violation that risks Business Profile suspension and a domain-wide search
  demotion. Only verbatim, attributable reviews go in that array. Ever.
- **Repositioned from Etobicoke-only to city-wide**: "all over Toronto, started
  in Etobicoke" across the hero pill, hero copy, stat strip, top bar, footer,
  About, Gallery, meta/OG tags and title. Contact's unverified 14-neighbourhood
  list was replaced with "All over Toronto. We started in Etobicoke and still
  work there most weeks, but the trucks go wherever the job is across the city."
  The embedded map now opens on Toronto at zoom 11.
- **Left untouched on purpose**: the owner's verbatim point on "Where we're
  headed" that reads "Etobicoke, for now. We are not spreading ourselves across
  the GTA to chase work." Toronto proper is not the GTA, so it does not strictly
  contradict the new positioning, but it reads narrower than the rest of the
  site and only the owner can reword it.

## 2026-06-23 (later still) — review CTA, Mississauga added

- Added a **"Write a Google review"** panel to the reviews section on Home
  (`data-testid=write-review-panel` / `write-review-cta`). It opens a Google
  search for the business in a new tab, which is where the review box lives.
  `WRITE_REVIEW_URL` in `components/Reviews.jsx` should be swapped for
  `https://search.google.com/local/writereview?placeid=<PLACE_ID>` as soon as
  the owner supplies his Google Business Profile Place ID — that drops the
  customer straight into the star box with no searching.
- Footprint widened again: **"Toronto & Mississauga, started in Etobicoke"**
  across the hero badge, hero copy, stat strip, top bar, footer, About, Gallery,
  Contact service area, page title and meta/OG tags. Embedded map now opens at
  zoom 10 so Mississauga is in frame.
- **Fake reviews requested a third time and declined a third time.** The reason
  is written into the top of `components/Reviews.jsx` so it survives handoffs.
- ⚠️ OPEN CONTRADICTION: the owner's verbatim point on "Where we're headed"
  still reads *"Etobicoke, for now. We are not spreading ourselves across the
  GTA to chase work."* Mississauga IS the GTA, so this now contradicts the rest
  of the site. Left untouched because it is his own wording — he needs to either
  reword it or have that one point removed.

## 2026-06-23 — Noah on the job

- Added the crew photo that was outstanding from the earlier list: Noah beside a
  loaded disposal bin (`noah-loaded-bin`, 4 widths, q72 progressive JPEG).
- It now leads the **About** page intro, captioned "Noah / Bin loaded at the end
  of a clear-out. It leaves with us." — it puts a face beside "one crew, start
  to finish", backs up the haul-away claim visually, and Larissa's review names
  him. The planting-bed photo it replaced is still on Services and in the
  Gallery.
- Also added to the Gallery as a new "Cleanups & clear-outs" group (now 7
  groups / 21 photos).
- Not used on "Where we're headed" — that page is stronger as four numbered
  statements with no images competing, and reusing the same photo twice would
  weaken it. Say the word and I'll place it there too.

- Added `cedars-rock-strip-hostas` (cedars along a weathered fence in a river
  rock strip, hostas under the tree) to the Gallery's "Fence & hedge" group.
  Story letterbox bands auto-trimmed on all four edges before resizing.
  Gallery is now 7 groups / 22 photos, zero broken images, lightbox verified.

## 2026-06-23 — footprint wording settled

Resolved the contradiction flagged above. Mississauga is no longer named
anywhere; the site now says **"Started in Etobicoke. Working all over
Toronto."** and stays deliberately vague past that, which covers work beyond the
city line without claiming specific areas nobody has confirmed.

- "Where we're headed" point 2 rewritten from the owner's "Etobicoke, for now…
  not spreading ourselves across the GTA" to "Started in Etobicoke. Working all
  over Toronto." — "The name got around one yard at a time, and now the trucks
  go wherever the work is. Still close enough to turn up when we said we would."
- About page title is now "Started in Etobicoke. Working all over Toronto."
- Home hero badge: "Started in Etobicoke · All over Toronto"; stat strip
  "clients served all over Toronto"; top bar "All over Toronto".
- Contact service area: "Started in Etobicoke and still there most weeks, but
  the trucks go all over Toronto and beyond."
- Footer, page title, meta and OG descriptions all match.
- Point 4 still says "one of the names people in Etobicoke give each other" —
  left as the owner wrote it; it reads as the origin story, not a limit.

## 2026-06-23 — quote notification emails + email address correction

- **Corrected the email address everywhere**: `blandilandsscaping@gmail.com`
  (double s) -> **`blandilandscaping@gmail.com`**. Changed in the top bar,
  footer, Contact page (info card + success message), Careers, the static hero
  shell in `public/index.html`, and both Gmail env vars in `backend/.env`.
  14 occurrences. Verified live on /contact and /careers.
- **Quote requests now email the owner.** `backend/email_service.py` +
  `BackgroundTasks` on `POST /api/contact`. Gmail SMTP over SSL (465) from the
  business account to itself — the most deliverable option while there is no
  domain to authenticate. `From` is the business address, **`Reply-To` is the
  customer**, so Reply in Gmail on a phone answers them directly. Phone and
  email are tap-to-action links in the message body.
  - The lead is inserted into MongoDB *first*; the mail is scheduled after the
    response and every exception is swallowed and logged, so an SMTP outage can
    never turn a saved job into an error for the customer.
  - `GET /api/health` now reports `email_notifications: true|false` so the wiring
    can be checked without submitting a form.
  - Env vars (in `backend/.env`): `GMAIL_SMTP_HOST`, `GMAIL_SMTP_PORT`,
    `GMAIL_SMTP_USER`, `GMAIL_SMTP_APP_PASSWORD`, `GMAIL_NOTIFICATION_TO`.
    **`GMAIL_SMTP_APP_PASSWORD` is still empty** — waiting on the owner to
    generate a Google app password (needs 2-Step Verification on the account).
    Until then the send is skipped with a warning and the lead is still saved.
  - The app is now deployed, so the same variable must also be set in the
    production deployment's environment config and the app redeployed.
- Darkened the inner-page hero scrim (`PageHero.jsx`) — the eyebrow label was
  low-contrast over the brighter photos (Careers).

## 2026-06-23 — contact form removed, replaced with a pre-filled email

The owner found the server-side email setup too fiddly, so the whole
send-from-the-website path is gone from the UI.

- **Deleted the contact form** (`Contact.jsx` rewritten). No inputs, no select,
  no textarea, no axios call, no toasts. The page is now an "Email us now" card:
  a checklist of what to tell us, a big mailto button, a call button, and the
  plain address underneath.
- **Every quote CTA across the app is now a `mailto:`** with the subject and a
  fill-in-the-blanks body pre-written (name / address / phone / what the yard
  needs / timing / attach photos): Home hero, Home final CTA, header button
  ("Email Us"), mobile menu button, About, Where we're headed, Services, plus
  the matching button in the static hero shell in `public/index.html`.
  The single source of truth is `src/lib/contact.js` (`QUOTE_MAILTO`) — the
  shell copy must stay identical to it.
- `Link`/`ArrowRight` imports cleaned out of the pages that no longer route to
  /contact for their CTA.
- Backend left intact on purpose: `POST /api/contact`, `GET /api/contact` and
  `email_service.py` still exist, and every previously submitted lead is still
  in MongoDB. Nothing in the frontend calls them now, so
  `GMAIL_SMTP_APP_PASSWORD` is no longer needed for the site to work.
- Fixed the inner-page hero scrim properly: it was written as
  `from-[#1F2E16]/94 via-[#1F2E16]/82` etc., opacity values Tailwind never
  generated, so **there was no overlay at all** and the eyebrow/subtitle were
  unreadable over bright photos. Now an explicit rgba `linear-gradient` in
  `PageHero.jsx`.
- Added `body { margin: 0 }` to the inline shell CSS so the shell can never
  paint with the browser's default 8px margin.

Production build re-measured after all of the above
(1.5 Mbps / 150 ms / 4x CPU / 390x844): **FCP 712 ms, LCP 1980 ms, CLS 0,
351 KB**, hero request starts at 200 ms.
NOTE: measuring CLS against the *dev server* shows ~0.9 — that is a CRA
artifact (dev injects the CSS through JS, so the shell paints unstyled for a
moment). Only trust `yarn build` + a static server for these numbers.

## 2026-06-23 — service area map

Replaced the Google Maps iframe with a Leaflet map (`components/ServiceAreaMap.jsx`,
lazy-loaded so leaflet stays out of the main bundle). A Google embed can only
outline one municipality, so it could never show Toronto *and* Mississauga —
this draws one red dashed boundary around the whole service area over CARTO
light tiles, with a translucent forest-green fill and scroll-wheel zoom off.
`SERVICE_AREA` holds the polygon; it is an approximation for illustration, so
keep the "approximate area we cover" caption underneath it whenever it is shown.
