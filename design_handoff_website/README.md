# Handoff: Claudette Sabbag — Author Website (multi-page build)

## Overview
A marketing/author website for novelist **Claudette Sabbag**, author of *Deer in the Road*. The site introduces the author and book, drives readers to retailers, and hosts two evergreen content streams the author updates over time: **Moments** (a journal feed) and **Events** (upcoming appearances + past recaps). It also has a **Contact / Newsletter** page.

Target domain: **claudettesabbag.com**
Intended stack: **Astro** (static site) → **GitHub** → **Netlify** (build, host, HTTPS, forms).
Content editing after launch: a no-code dashboard via **Decap CMS** (free, Git-based) so the author adds Moments/Events through a form, no code.

---

## About the Design Files
The HTML files in this bundle are **design references**, not production code to ship as-is. They are high-fidelity prototypes showing the intended look, layout, type, color, and behavior. The task is to **recreate these designs in Astro** using a shared layout + component structure and Astro **content collections** for the Moments and Events streams — not to copy the static HTML verbatim.

All five page types share one stylesheet (`styles/site.css`). Port that into the Astro project as global CSS (or a single global stylesheet) — the tokens and component classes are already organized for reuse.

## Fidelity
**High-fidelity.** Colors, typography, spacing, shadows, and hover states are final and should be reproduced exactly. Use the exact hex values, font families, and the provided CSS. The layouts are responsive (mobile-first intent — see Responsive section).

---

## Pages / Views

### 1. Homepage (`Homepage.html`)
Already designed and approved. Single long scroll: sticky nav → hero (author photo + intro) → featured book (*Deer in the Road* w/ retailer buttons) → praise quotes → about → Writers' CLC → **Moments preview** (gallery, links to /moments) → creative family (YouTube links) → iDeer Publishing → **Events preview** (links to /events) → newsletter → footer.
- The Moments and Events sections are **previews/teasers** with "View all moments" / "See all events" buttons linking to the dedicated pages.

### 2. Moments — listing (`Moments.html`)
- **Purpose:** Reverse-chronological journal feed the author adds to over time.
- **Layout:** Masthead (band bg, centered) → a **featured/latest** entry (`.moment-feature`, 2-col: photo left, copy right) → a 3-col **grid** of cards (`.moment-grid` / `.m-card`) → newsletter band → footer.
- **Each entry (card):** image (4:3), date label (`.m-date`), title (`h3`), 2–3 line excerpt, "Read more" link → the entry's own page.
- **Content source:** Astro content collection `moments` (see Content Model). Featured = most recent.

### 3. Moment — single entry (`Moment Entry.html`)
- **Purpose:** Full journal post.
- **Layout:** `.article` (max 760px) → back link → date + title (`h1`, with `<em>` accent on a word) → hero figure w/ caption → body (drop-cap first paragraph) → footer row (share links + prev/next) → newsletter band → footer.

### 4. Events — listing (`Events.html`)
- **Purpose:** Upcoming appearances + past recaps (blog-style).
- **Layout:** Masthead → **Upcoming** section (`.event-feature`, flyer + details + RSVP buttons; show empty-state `.empty-state` when none) → **Past events** section on band bg (`.recap-grid` / `.recap` cards: photo left, date/title/excerpt/recap-link right) → newsletter → footer.
- **Content source:** content collection `events` with an `eventDate` field; split into upcoming (date ≥ today) vs past (date < today) at build/render time.

### 5. Event — single post (`Event Post.html`)
- **Purpose:** Event detail (upcoming) or recap (past).
- **Layout:** `.article` → back link → date/time + title + location → flyer/hero → body → a "details" block (`.event-feature` single-col: where/when/format + RSVP buttons) → share/footer row.
- **Behavior:** If `eventDate` is in the past, swap RSVP CTA for a "This event has passed — see upcoming" note (logic to implement in Astro).

### 6. Contact / Newsletter (`Contact.html`)
- **Purpose:** Contact form + newsletter signup + direct links.
- **Layout:** Masthead → 2-col `.contact-grid` (left: `.contact-form` card with name/email/subject/message + submit; right: `.contact-aside` with intro + `.contact-lines` list of email/Instagram/Facebook/Goodreads) → newsletter band → footer.
- **Forms:** Wire to **Netlify Forms** (add `data-netlify="true"` + a honeypot field). Newsletter: see Newsletter Service note.

---

## Navigation (shared header + footer — appears on every page)
Build as a single reusable Astro layout.

**Header (sticky):** wordmark "Claudette Sabbag / AUTHOR" → links: Books (`/#book`), About (`/#about`), Moments (`/moments`), Events (`/events`), Newsletter button (`/contact`). Add `.active` underline on the current section. Collapses on mobile (hide `.navonly` < 880px — implement a proper mobile menu; the comp simply hides links).

**Footer:** wordmark, foot-nav (same links), socials (Instagram, Facebook, Goodreads, Email), copyright line.

---

## Design Tokens (from `styles/site.css`)
```
--bg:        #faf6f2   (warm cream page)
--bg-lav:    #efe7ed   (lavender band / --band)
--bg-card:   #fffcfa   (card surface)
--ink:       #2f2832   (primary text / footer bg)
--soft:      #867a86   (muted text)
--line:      #e6dce2   (borders/dividers)
--plum:      #7d4f6b   (--accent)
--plum-deep: #5d3a50   (--accent-deep)
--plum-soft: #d9c6d3   (--accent-soft)

Display font: 'Newsreader', Georgia, serif   (headings; weight 300–400, italic <em> accents)
Body font:    'Mulish', system-ui, sans-serif (size 17px base, line-height 1.65)
(Also loaded: Spectral, Lora — Lora used on homepage H1. Newsreader is the primary display face.)

Radius: 2–4px (small, restrained)
Shadow: 0 30px 60px -44px rgba(95,58,80,.4)  (soft plum-tinted lift)
Max width: 1180px content; 760px article column
Section padding: clamp(64px,8vw,108px) vertical
Overline: 12.5px, 600, letter-spacing .22em, uppercase, plum
Buttons: .btn (solid plum) / .btn.ghost / .btn.sm — radius 2px, 1.5px border
```
A homepage Tweaks panel offers 4 alt palettes (sea teal, dusk rose, sage) and heading-font swap — **not needed in production**; ship the default plum palette + Newsreader.

---

## Content Model (Astro content collections)

### `moments` collection
| field | type | notes |
|---|---|---|
| `title` | string | entry title |
| `date` | date | display + sort (newest first; newest = featured) |
| `image` | string | path to photo (assets/) |
| `imageAlt` | string | alt text |
| `excerpt` | string | 2–3 lines for the card |
| body | markdown | full post (rendered with drop-cap on first paragraph) |

### `events` collection
| field | type | notes |
|---|---|---|
| `title` | string | event name |
| `eventDate` | date | drives upcoming vs past split |
| `time` | string | e.g. "7:00pm" |
| `location` | string | venue + city |
| `format` | string | e.g. "Hybrid — in person or via Zoom" |
| `flyer` | string | flyer/photo path |
| `excerpt` | string | listing card text |
| `rsvpUrl` | string (optional) | link for upcoming |
| `status` | enum | derive from eventDate, or manual override |
| body | markdown | description / recap |

> The comp content (dates, recap text) is **placeholder** for layout. Real Moments/Events content will be entered via the CMS. The June 8 Novel Ideas Book Club is a real event — but treat it as past if building after that date.

---

## Interactions & Behavior
- **Sticky nav:** adds blur/border background on scroll (`.scrolled`) — see homepage inline script. On sub-pages the nav is always solid (`.solid`).
- **Card hovers:** `translateY(-4px)` + soft shadow + border tint; images scale `1.04` inside `.m-card`. 0.2–0.4s ease.
- **Read-more / back links:** arrow nudges on hover.
- **Links underline:** nav links grow a 1.5px plum underline on hover/active.
- **Reduced motion:** wrap non-essential transitions in `@media (prefers-reduced-motion: no-preference)`.

---

## Build Requirements (bake these in from the start)

### Mobile-first & responsive
Design mobile-first. Breakpoints already in CSS: 900 / 880 / 600px. Implement a real mobile nav menu (comp just hides links). Hit targets ≥ 44px.

### SEO
- Per-page unique `<title>` + meta description (templated from frontmatter).
- Open Graph + Twitter card tags (title, description, image) on every page — use the book cover / author photo as default OG image.
- `@astrojs/sitemap` for auto `sitemap.xml`; add `robots.txt` allowing all + pointing to sitemap.
- Canonical URLs based on `https://claudettesabbag.com`.
- Semantic HTML, one `<h1>` per page, logical heading order.
- Fast Core Web Vitals — Astro ships zero JS by default; keep it that way. Serve responsive images (use `astro:assets` `<Image>`); the `assets_web/` folder has pre-compressed versions.

### AEO (answer-engine optimization)
- Clean, semantic, well-structured content (headings + paragraphs) so LLM crawlers parse it.
- Add an **`llms.txt`** at the site root summarizing who Claudette is, the book, and key links.
- FAQ-style clarity where natural (e.g. book details, how to invite to a book club).

### Structured data (schema.org JSON-LD) — add deliberately
- **Person** (Claudette Sabbag) site-wide / on About.
- **Book** for *Deer in the Road*: name, author, ISBNs (979-8-9862811-2-4 hc / -3-1 pb / -4-8 ebook), publisher (iDeer Publishing), retailer offer links.
- **Event** on each event entry (name, startDate, location, eventAttendanceMode for hybrid).
- **Article / BlogPosting** on each Moment + Event post.
- **BreadcrumbList** for nav hierarchy.
- **Organization** for iDeer Publishing where referenced.
Validate with Google Rich Results Test.

### Analytics & Search Console
- **GA4:** add Measurement ID via env var; load efficiently (Partytown or a deferred script) so it doesn't hurt CWV.
- **Google Search Console:** verify via DNS TXT (preferred) or GA4; submit `sitemap.xml`.
- (Provide the author step-by-step account setup instructions; code hooks should already be in place.)

### Security
- Static output = minimal attack surface. Netlify provides automatic SSL/HTTPS + CDN.
- Add security headers via `netlify.toml` (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security`).
- Forms: Netlify Forms with a **honeypot** field + Netlify's spam filtering (and optional reCAPTCHA). Never expose secrets client-side; keep API keys in Netlify env vars.
- Keep dependencies current (Dependabot on the GitHub repo).

### CMS (no-code editing) — Decap CMS
- Add Decap CMS at `/admin` with Git Gateway + Netlify Identity (invite-only, just the author).
- Configure collections matching the Content Model above, with image upload, so the author fills a form and hits Publish → Git commit → Netlify rebuild (~60s).

### Newsletter service
The author **does not have one yet.** Recommend **Mailchimp** or **Buttondown** (free tiers). Implement the signup form to POST to the chosen provider's embed/API. Until chosen, wire the field to Netlify Forms as a temporary collection point. Flag this as a decision needed before launch.

### Link fixes / wiring
- External links in the comps are **real and correct** (Amazon, B&N, Bookshop, Apple, Kobo, both YouTube links, Writers' CLC, iDeer, Instagram, Facebook, Goodreads, mailto). Keep them.
- Internal anchor links (`#book`, `#about`) stay as homepage anchors; **Moments/Events/Newsletter become real routes** (`/moments`, `/events`, `/contact`).
- Contact + newsletter forms are non-functional in the comp (`onsubmit="return false;"`) — wire them up for real.

---

## Assets
Images live in the project's **`assets/`** folder (full-res) and **`assets_web/`** (pre-compressed for web — prefer these or run through `astro:assets`).
Key files: `claudette-desk.jpg` (hero), `cover-flat.jpg` / `cover.png` (book), `books-arrived.jpg`, `ptown-bookshop.jpg`, `book-club.jpg`, `author-table.jpg`, `writing-desk-winter.jpg`, `writing-crew.jpg`, `news-clipping.jpg`, `best-stories.jpg`, `event-june8.jpg`, `event-wpl.jpg`, `clc-suite.jpg`, `live-music.jpg`, `marielle.jpg`.
Fonts: Google Fonts — Newsreader, Mulish, Spectral, Lora (self-host via `@fontsource` for performance + privacy).

---

## Files in this bundle
- `Homepage.html` — approved homepage (reference for shared nav/footer + hero/book/about/etc.)
- `Moments.html` — Moments listing
- `Moment Entry.html` — single Moment
- `Events.html` — Events listing (upcoming + past)
- `Event Post.html` — single Event
- `Contact.html` — Contact / Newsletter
- `styles/site.css` — shared design system (tokens + all component classes)

> Images referenced by these files are in the project `assets/` and `assets_web/` folders (not duplicated here to keep the bundle small).

---

## Suggested build order (for Claude Code)
1. `npm create astro@latest` → minimal/empty, TypeScript, add `@astrojs/sitemap`, `astro:assets`, `@fontsource` fonts.
2. Port `site.css` to global styles; set up the shared `<Layout>` (head/SEO, nav, footer).
3. Build static pages: home, contact.
4. Define `moments` + `events` content collections; build listing + `[slug]` dynamic pages.
5. Add JSON-LD schema components; OG tags; sitemap; robots; llms.txt.
6. Wire Netlify Forms (contact + newsletter placeholder) with honeypot.
7. Add Decap CMS at `/admin` (Netlify Identity + Git Gateway).
8. Add GA4 + `netlify.toml` security headers.
9. Deploy to Netlify; connect claudettesabbag.com; verify Search Console + submit sitemap.
10. QA: Lighthouse (mobile), Rich Results Test, link check, form test.
```
