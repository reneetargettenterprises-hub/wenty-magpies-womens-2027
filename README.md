# Wenty Magpies Women's Premiership 2027

The Magpies' Nest — official home of the **Wentworthville Magpies Women's Premiership 2027**: fixtures, news, the flock, coaches, gallery, playbook, film, and the 2026 archive.

Built as a static site (plain HTML/CSS/JS, no build step) in a strict **black & white** theme. Host free on **GitHub Pages** (Settings → Pages → Deploy from branch → `main`).

## Brand voice
Magpie/bird terminology throughout: the site is **the Nest**, the team is **the flock**, players **join the flock**. Avoid generic words like "hub" or "squad" in site copy. "Black & white" stays (the Magpies' colours).

## Pages

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Landing — hero, next fixtures, latest news, quick links |
| News | `news.html` | Announcements & match reports |
| Key Dates | `key-dates.html` | Fixtures, finals, byes, training, events |
| The Flock | `roster.html` | Players — numbers, names, positions |
| Coaches | `coaches.html` | Coaching & support staff |
| Playbook | `playbook.html` | Team systems + downloadable PDFs |
| Film from the Nest | `videos.html` | Highlights, analysis, 2026 archive clips |
| Gallery | `gallery.html` | Photos from match days & club events |
| 2026 Archive | `archive-2026.html` | 2026 results, awards, highlights |

## How to customise

- **Logo**: official logos live in `assets/img/` — `logo.png` (black version, for light backgrounds), `logo-white.png` (white version, used in the black header/footer), `favicon-64.png` (tab icon). To swap, replace those files; every page references them already.
- **Colours**: brand palette sampled from the logo — `#000000` black, `#FFFFFF` white, `#999999` gray — defined as `--brand-black/white/gray` at the top of `assets/css/style.css` and used throughout via the `--black/--white/--fog` variables.
- **Players / coaches**: edit the cards in `roster.html` and `coaches.html`.
- **Fixtures**: the 2027 draw lives in two places — the `.fixture` rows in `key-dates.html` / `index.html`, and `assets/js/fixtures.js` (which drives the season calendar grid). Keep them in sync.
- **Season calendar**: `content/wenty-magpies-2027.ics` is a ready-to-import calendar of all 14 rounds + byes (absolute UTC instants, so every calendar app shows them in the viewer's local time). The "Season Calendar" grid on `key-dates.html` renders from `fixtures.js`. Download buttons on the home and key-dates pages.
- **Kick-off times**: the NSWRL draw publishes UTC; the site shows Sydney local time (AEST, UTC+10 — May–Aug is before daylight saving). Published UTC instants are kept in `fixtures.js` (`ko`) alongside the display time (`koLocal`).
- **Pre-season 2027**: combine Sat 30 Jan (9am–12pm, Ringrose Park), trial Sun 7 Feb, training from Mon 15 Mar — reflected on News, Key Dates, home cards and the Calendar variants (preseason start in `main.js`).
- **Nav**: 3 key items (Home, Key Dates, Join the Flock) + a "More ▾" dropdown with the rest, on every page.
- **Playbook password gate**: `playbook.html` is gated by a password (default `Flock2027!`). The check is a SHA-256 comparison in `assets/js/main.js` (`initPlaybookGate`) — change the `HASH` constant to change the password. NOTE: this is obfuscation only (a static site has no real login); it keeps casual visitors out but not anyone who reads the source. For real protection you'd need a host with auth (e.g. Cloudflare Access).
- **Join the Flock EOI**: `join.html` embeds the official Google Form ("Wenty Magpies HN EOI 2027") in an iframe, with a fallback link. Responses land in the form's linked Google Sheet.
- **Calendar variants**: `calendar.html` renders two draft yearly calendars (Variant 1: Mon/Wed/Fri all season; Variant 2: + fortnightly Saturday from 6 Mar in preseason only), overlaid with the official draw. Edit `renderCalendarVariants` in `assets/js/main.js` (preseason/in-competition dates, training nights, fortnightly start).
- **Playbook PDFs**: drop files into `content/` and update the `href`s in `playbook.html`.
- **Videos**: replace the placeholder `.video-card` links in `videos.html` with YouTube/Vimeo URLs or embeds.
- **Photos**: drop images into `assets/img/gallery/` and replace the `.ph` tiles in `gallery.html` with `<img>` tags.

## Structure

```
index.html  news.html  key-dates.html  roster.html  coaches.html
playbook.html  videos.html  gallery.html  archive-2026.html
assets/css/style.css   assets/js/main.js   assets/img/   content/
```
