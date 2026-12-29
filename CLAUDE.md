# Claudette Sabbag — author website

Live at **https://claudettesabbag.com**. Astro 5 static site, hosted on Netlify,
code on GitHub at `Pub2Day-APPs/Claudette-s-Website`.

The person working here is usually **Claudette** (the author) or **Lew**. Neither
is a developer: explain steps in plain language, keep replies short, and make
the changes yourself rather than asking them to edit files.

## The workflow (always the same)

1. **Preview** — start the dev server with `preview_start` using the
   `astro-dev` config in `.claude/launch.json` (http://localhost:4321). If the
   preview goes blank or links show "this site can't be reached", the dev
   server stopped: just restart it.
2. **Edit** — make the requested change and check it in the preview.
3. **Publish only when asked.** When they say "publish it": run `npm run build`
   (must pass), commit to `main`, and `git push origin main`. Netlify rebuilds
   automatically; the live site updates in ~15–60 seconds. Confirm on the live
   site, then tell them it's live.

Never publish without being asked. One "publish it" covers only the changes
made up to that point.

## Where things live

- `src/pages/index.astro` — homepage. Section order: hero → About → book
  (*Deer in the Road*) → Praise → iDeer Publishing → My writing places
  (Writers' CLC + Write Club Brew Crew boxes) → Moments gallery → creative
  family → Events → newsletter.
  - The homepage **Moments gallery is hand-written** in this file (photo +
    caption per item, newest first). It is separate from the Moments page —
    when a Moment is added or changed, ask whether the homepage gallery
    should match.
- `src/content/moments/*.md` — Moments page entries (photo, title, short
  description; no detail pages). Fields: `title`, `date` (drives newest-first
  order; newest is the big featured box), `image`, `imageAlt`, `excerpt` (the
  sentence under the title), optional `dateLabel` (shown instead of the date,
  e.g. "In Memoriam"), optional `imagePosition` (CSS object-position to keep
  faces in frame on tall photos, e.g. `50% 30%`).
- `src/content/events/*.md` — events. `eventDate` splits Upcoming vs Past at
  build time; optional `dateLabel` replaces the date block (e.g. "Friday,
  November 20, 2026, 5:30pm–8:30pm"); optional `status: upcoming|past`
  overrides the date check. Upcoming events also feature on the homepage.
- `src/assets/images/` — all photos. New photos go here (sensible lowercase
  names); Astro optimizes them at build.
- `src/components/` — shared Nav, Footer, Newsletter, head/SEO.
- `src/styles/global.css` — design system. Keep the existing colors, fonts and
  spacing; don't restyle unless asked.
- `public/llms.txt`, `public/robots.txt` — AI/search summary files.

## Style conventions

- Headings are sentence case. Book titles in italics (*Deer in the Road*).
- Claudette's email on the site is Claudette@ClaudetteSabbag.com.
- Photos the user pastes into chat are usually also saved on disk (Downloads
  or Desktop) — find the newest image file there and copy it into
  `src/assets/images/`.

## Still open (not yet done)

- Google Analytics 4 and Google Search Console (need the GA4 Measurement ID
  and DNS access).
- SEO / AI-search / local SEO improvements (FAQ section, schema, titles).
- Newsletter: sign-ups currently collect in Netlify Forms; plan is Mailchimp.
- Optional no-code editing dashboard (Decap CMS).
