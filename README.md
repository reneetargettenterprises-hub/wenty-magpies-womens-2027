# Wenty Magpies Women's Premiership 2027

Official one-stop hub for the **Wentworthville Magpies Women's Premiership 2027** — fixtures, news, roster, coaches, gallery, playbook, video library, and the 2026 archive.

Built as a static site (plain HTML/CSS/JS, no build step) in a strict **black & white** theme. Host free on **GitHub Pages** (Settings → Pages → Deploy from branch → `main`).

## Pages

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Landing — hero, next fixtures, latest news, quick links |
| News | `news.html` | Announcements & match reports |
| Key Dates | `key-dates.html` | Fixtures, finals, byes, training, events |
| Roster | `roster.html` | Squad — numbers, names, positions |
| Coaches | `coaches.html` | Coaching & support staff |
| Playbook | `playbook.html` | Team systems + downloadable PDFs |
| Videos | `videos.html` | Highlights, analysis, 2026 archive clips |
| Gallery | `gallery.html` | Photos from match days & club events |
| 2026 Archive | `archive-2026.html` | 2026 results, awards, highlights |

## How to customise

- **Logo**: official logos live in `assets/img/` — `logo.png` (black version, for light backgrounds), `logo-white.png` (white version, used in the black header/footer), `favicon-64.png` (tab icon). To swap, replace those files; every page references them already.
- **Colours**: brand palette sampled from the logo — `#000000` black, `#FFFFFF` white, `#999999` gray — defined as `--brand-black/white/gray` at the top of `assets/css/style.css` and used throughout via the `--black/--white/--fog` variables.
- **Players / coaches**: edit the cards in `roster.html` and `coaches.html`.
- **Fixtures**: the 2027 draw lives in two places — the `.fixture` rows in `key-dates.html` / `index.html`, and `assets/js/fixtures.js` (which drives the season calendar grid). Keep them in sync.
- **Season calendar**: `content/wenty-magpies-2027.ics` is a ready-to-import calendar of all 14 rounds + byes (kick-off times as published on nswrl.com.au). The "Season Calendar" grid on `key-dates.html` renders from `fixtures.js`. Download buttons on the home and key-dates pages.
- **Playbook PDFs**: drop files into `content/` and update the `href`s in `playbook.html`.
- **Videos**: replace the placeholder `.video-card` links in `videos.html` with YouTube/Vimeo URLs or embeds.
- **Photos**: drop images into `assets/img/gallery/` and replace the `.ph` tiles in `gallery.html` with `<img>` tags.

## Structure

```
index.html  news.html  key-dates.html  roster.html  coaches.html
playbook.html  videos.html  gallery.html  archive-2026.html
assets/css/style.css   assets/js/main.js   assets/img/   content/
```
