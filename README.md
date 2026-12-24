# Safarnama — India journeys (frontend prototype)

A multi-page, animated frontend prototype for an India-based inbound travel company. **Private design prototype: do not deploy publicly.** Every page carries `noindex`, and `robots.txt` blocks all crawlers.

> "Safarnama" (Urdu/Persian for *travelogue*) is a **temporary brand name**. You can replace it in one place: `src/config/site.ts`.

## Run locally

Requirements: Node.js 20 or later (tested with Node 24).

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:4321 (Astro picks the next free port if 4321 is taken).

To build and preview the production version:

```powershell
npm run build
```

```powershell
npm run preview
```

The static site is written to `dist/`.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 7** (static output) | Zero-JS by default, fast pages and data-driven routes; works with any CMS |
| Language | TypeScript | Typed content models for tours, destinations and articles |
| Styling | Hand-written CSS with design tokens (`src/styles/global.css`) | Gives full editorial control with no utility-class noise |
| Motion | GSAP + ScrollTrigger, Lenis smooth scroll | Drives the hero headline reveal, the scroll-lit statement, parallax, the region showcase, route drawing and the timeline path |
| Interactivity | Small vanilla TS scripts inside Astro components | No framework runtime needed. React islands can be added later if required |
| Images | `astro:assets` → responsive WebP from local JPGs | Gives optimised sizes, lazy loading and no layout shift |
| Hero video | Two openly licensed Wikimedia Commons clips (720p WebM) in `public/video/` | Plays muted on a loop with a poster fallback and a pause button |
| Map | DataMeet India state boundaries (Survey of India-aligned), simplified to SVG | Accurate shapes with no map-tile dependency |
| SEO | `@astrojs/sitemap`, JSON-LD per template | Provides the sitemap and structured data listed below |

## Design direction

The look follows the client's reference site (reddottours.com) in mood, palette and type, with its own brand, copy and code. It has:

* a full-screen video hero with the headline at the bottom left;
* a warm stone background (`#f4f3ef`), warm grey-brown text (`#5c5448`), espresso dark sections (`#2c2623`), a dusty-rose accent (`#b78984`) and rust badges (`#6e270f`);
* light serif headings with italic emphasis (Fraunces, standing in for the reference's commercial F37 Wicklow), Inter Tight body text (standing in for PP Neue Montreal) and a handwritten script (Mrs Saint Delafield) for small accents;
* a homepage in the reference's order: two-column introduction with overlapping photos, full-screen region showcase with numbered tabs, "This way for ideas" list with photos that follow the hovered idea, a film that opens to full screen as you scroll, a dark "Be our guest" stays band, itinerary cards, the interactive map, a featured-stays carousel, experiences, the journal grid and a full-bleed closing call to action;
* a header with text links, a centred wordmark and a "Plan your trip" pill on desktop; on screens narrower than 1024 px the links move into a full-screen menu and a sticky dusty-rose "Plan your trip" bar appears instead.

**Full-width layout.** Every page runs edge to edge. Each section uses the same side margin as the header (the `--gutter` token), so content always lines up with the logo and navigation. From 1440 px upward the root font size grows with the screen (`html { font-size: calc(100vw / 90) }`), and all sizes are set in `rem`, so 1920 and 2560 px screens show the same composition as a 1440 px laptop, only larger. Tablet (below 1024 px) and mobile (below 700 px) keep their own layouts.

To use the reference's exact typefaces, buy licences for F37 Wicklow and PP Neue Montreal and swap the `--serif` and `--sans` tokens in `global.css`.

**Three.js was deliberately left out.** It would add about 600 KB without helping visitors choose a trip.

## Project structure

```
src/
  config/site.ts         brand, contact placeholders, nav
  data/
    destinations.ts      58 destinations (content, coordinates, seasons)
    regions.ts           9 travel regions
    tours.ts             25 sample tours + itinerary generator
    content.ts           experiences, stays, month guide, services, FAQs, sample stories
    articles.ts          12 journal articles
    indiaMap.ts          generated SVG paths for the map
    imageCredits.json    licence register used by /credits/
  components/            Header (full-screen menu), Footer (with sticky plan bar), Photo, TourCard, TripFinder, MonthGuide, Faq, PageHero, FinalCta, home/*
  layouts/Base.astro     SEO head, JSON-LD, header/footer, global scripts
  pages/                 all routes (see below)
  scripts/main.ts        smooth scroll, header, menu, reveals, magnetic buttons
  assets/images/         downloaded, openly licensed photographs (by group)
public/                  robots.txt, favicon, video/ (hero clips)
docs/                    image and data licensing register, screenshots
```

## Pages

Home · `/destinations/` · `/regions/[region]/` (9) · `/destinations/[slug]/` (58) · `/tours/` · `/tours/[slug]/` (25) · `/tours/type/[collection]/` (luxury, golden-triangle, rajasthan, south-india, himalayan, wildlife, honeymoon, family) · `/experiences/` · `/accommodation/` · `/best-time-to-visit-india/` · `/trip-finder/` · `/plan-your-trip/` · `/about/` · `/why-travel-with-us/` · `/journal/` · `/journal/[slug]/` (12) · `/faqs/` · `/contact/` · `/privacy-policy/` · `/terms/` · `/booking-conditions/` · `/sitemap/` · `/credits/` · 404

## The enquiry planner (`/plan-your-trip/`)

A quiz-style form with one question per screen:

1. Regions, as picture cards (multiple choice, or "Surprise me")
2. Interests, as picture cards
3. Travel style (one choice; it moves on automatically)
4. Months, year and trip length
5. Who is travelling (couple, honeymoon, family, friends, solo), with adult and child counters
6. Preferred stays (optional)
7. Contact details, with optional dietary, accessibility and other notes, and consent

The side photograph changes with each question. Links such as `?tour=golden-triangle` or `?where=r:south` prefill the answers. Submission is simulated and shows a summary.

## Editing content

* **Tours**: add an object to `tours` in `src/data/tours.ts`. Give the route as `{ d: 'destination-slug', n: nights }`. The day-by-day itinerary, route map, related tours and schema are generated from it. Replace the generated itinerary with hand-written days when the product team is ready.
* **Destinations**: add to `src/data/destinations.ts` and put a photo at `src/assets/images/destinations/<slug>.jpg`.
* **No prices anywhere.** The site exists to generate enquiries. Every tour card, tour page and finder result leads to the enquiry form instead of a price.
* **Hero video**: replace the clips in `public/video/` and the `clips` list in `src/components/home/Hero.astro` with brand footage. Keep each clip short (10–20 s), muted, 720p–1080p WebM or MP4, under about 5 MB.
* **CMS-ready**: every template reads from typed arrays, so moving to a headless CMS (Sanity, Storyblok, Contentful) means swapping the import for a fetch.

## Placeholders to replace before launch

* Brand name, logo mark, domain (`site.ts`, `astro.config.mjs`)
* Email, phone, WhatsApp number, office address, social links
* Traveller stories (sample only), review widgets, team profiles
* Legal pages (privacy, terms, booking conditions) — need professional drafting
* Licences and financial protection (e.g. ATOL/ABTOT if selling to UK customers) — none are claimed
* Form handling: all forms are **simulated** and send nothing. Connect them to a CRM or enquiry endpoint. The planner's field names (`destinations`, `interests`, `style`, `months`, `year`, `duration`, `group`, `adults`, `children`, `accommodation`, `name`, `email`, `country`, `dial`, `phone`, `whatsapp`, `dietary`, `accessibility`, `notes`, `consent`, `tour`) map directly to CRM fields
* Before launch: set `noindex: false`, replace `robots.txt`, and set the real `site` URL

## SEO implementation

Semantic HTML with one `h1` per page · unique titles and descriptions · canonical URLs · breadcrumbs (visible and as `BreadcrumbList`) · Open Graph tags · `TravelAgency`, `TouristTrip`, `TouristDestination`, `Article`, `FAQPage` and `ItemList` JSON-LD · XML sitemap (`/sitemap-index.xml`) · HTML sitemap · descriptive alt text · direct "in short" answers at the top of journal articles for AI search engines.

## Accessibility and motion

Skip link, visible focus states, a keyboard-operable full-screen menu (Escape closes it), map pins and month tabs (arrow keys), labelled form errors with `aria-live` announcements, a pause control on the hero video (which starts paused when reduced motion or Data Saver is on), and native checkbox and radio inputs behind every picture card in the planner. Under `prefers-reduced-motion`, smooth scroll, pinning, parallax and reveals are all disabled and content shows straight away.

## Screenshots

`docs/screenshots/` has desktop (1440 px wide) captures of every homepage section in order, plus the quiz planner, and mobile (390 px wide) captures of the hero, introduction, region showcase and planner.

## Images

See `docs/IMAGE-AND-DATA-REGISTER.md`, which covers the photos, the two hero videos and the DataMeet map data. All photographs come from Wikimedia Commons under CC BY, CC BY-SA, CC0, Free Art Licence or public domain, and each is credited on `/credits/`. **Before public launch, review each image and the attribution requirements, or replace them with commissioned or licensed photography.** CC BY-SA images need attribution and share-alike notices.
