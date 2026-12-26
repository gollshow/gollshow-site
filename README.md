# gollshow

The site of **goll** (Ki Hyoung Oh): film director, painter, composer (as **gogolala**).

- **Live:** https://gollshow.com (DNS at Gabia → GitHub Pages; the old address gollshow.github.io/gollshow-site redirects here)
- **Admin:** https://gollshow.com/admin/ — how to use it, in Korean: **[docs/관리자-사용법.md](./docs/관리자-사용법.md)**
- Design rules for this round: [DESIGN.md](./DESIGN.md)

Built with [Astro](https://astro.build) (static output) and [Sveltia CMS](https://sveltiacms.app) (Git-based admin, sign-in with a GitHub token), hosted on GitHub Pages.

## What it looks like (round 4)

- **Home** — a WebGL pigment flow: four pigments (set in /admin → 사이트 설정) swirl and settle while the wordmark gathers out of them as ink. The pointer stirs the pigment, and a click or tap lets one drop fall into it (a ripple and a bloom of colour; left alone, a drop falls now and then by itself). No artwork on this first screen. Scrolling down dissolves the wordmark back into the pigment, which sinks into the ground, and the rooms come into focus over it one after another as a compact list, the latest film beside it ( pointing at a room keeps it sharp, softens the others and floods the ground with that room's colours; `src/scripts/rooms.ts`). An optional "Sound" switch plays a quiet generative chord that follows the stirring (`src/scripts/sound.ts`). Code: `src/scripts/hero.ts`.
- **Ground** — black (`#0C0C0D`, ink `#ECE9E2`) by default; `?bg=white` shows the white paper (`#F2F0EB`, ink `#1E1D1B`) for that visit. Colour lives only in the pigment and the works.
- **Language** — English by default; **KR** switches every label and every text that has a Korean version, and the browser remembers it.
- **Film comes first** (menu and admin): a three-column grid that can keep growing (`src/components/FilmTile.astro`). The newest film is large, two columns by two rows, with its logline and festival laurels; the others are 16:9 tiles with title, year, format and running time. With more than six films of more than one format, words above the grid pick out one format (`src/scripts/films.ts`). Until a film is published the page says "Films are on their way." An unpublished example entry shows how to fill one in (visible in `npm run dev` only).
- **Painting / Conté & Pastel / Digital** — the banner is a folding screen: the ten latest works stand side by side across the full width, about 40% of the screen tall, one panel open at its work's own proportions, the others waiting as narrow dim panels; every few seconds the next one opens (`src/scripts/screen.ts`). In the viewer a work's detail cuts follow below it: the ones uploaded in /admin, or two automatic close-ups when the original is large (`src/lib/details.ts`, served from `/detail/<id>.webp`). Below, "All works": a tidy index of equal cells, every work on the same baseline; pointing at a work lets its own colour glow faintly on the ground around it (`src/lib/palette.ts`). Click a work for the full-screen viewer (ink-bleed reveal, ←/→, swipe, Esc, "12 / 63", a **Process** button when there is a process video). Images are never shown larger than 1.5× their natural size.
- **A film's page** — the trailer or the whole film (click to play) with the title, logline, facts and laurels beside it, then synopsis, stills, credits, links and up to three other films.
- **Inner pages** share one frame: a low strip with a watercolour shape in the same four pigments, a different shape on each page (stroke, pool, diagonal, veil, ring, pour, two drops meeting; `src/scripts/band.ts`), with the menu and the page name in ink on it, then content on one width and one gutter. The pigment flows very slowly and a click lets a drop fall into it. Everything on inner pages arrives by coming into focus, soft to sharp (`src/scripts/reveal.ts`); only the home page uses the gathering-ink motion.
- **Music** and **About** — gogolala's platforms (Spotify as a click-to-load player). About: statement, bio beside the 2002 poster (which drifts slightly slower than the page), the three practices (a pigment bloom on hover), the record.
- **Contact** — commissions, screenings, exhibitions, interviews: one sentence and the direct address, and a short form that opens as an email in the visitor's own mail app (`src/scripts/contact.ts`). The site sends and stores nothing; a message too long for a mailto: address is copied instead.
- Page changes: the old page goes out of focus and the new one comes into it (View Transitions API). Reduced motion turns every movement off.

## How updates reach the site

```
/admin  ──Save──▶  commit to main  ──▶  GitHub Action "Deploy to GitHub Pages"  ──▶  gh-pages branch  ──▶  live (≈ 2–5 min)
```

Every push to `main` builds the site (`npm run build`) and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves, then checks the live URL. Progress: https://github.com/gollshow/gollshow-site/actions

## Content model

| Where | What |
|---|---|
| `src/content/art/painting.yml`, `conte-pastel.yml`, `digital.yml` | one file per category: `works` (list, in display order) with `image`, `title_en`, `title_ko`, `year`, `material`, `size`, `note`, `display` (S/M/L), `hidden`, `process` (video URL); `bulk` is the admin's "drop many images" field — the admin's save hook moves those into `works`, and the build shows anything left there too |
| `src/content/films/*.md` | one file per film: `published`, titles, `year`, `runtime`, `role_*`, `logline_*`, `still` + `focus`, `trailer`, `synopsis_*`, `stills`, `credits`, `festivals`, `links`, `order` |
| `src/content/pages/about.md`, `music.md`, `contact.md` | About (heading, statement, bio, poster, three practices, record, video, address — all EN/KR) and Music (name, platform links) and Contact (sentence, note, kinds of request) |
| `src/content/settings/site.yml` | wordmark, the four pigment colours, menu labels EN/KR, contact and links, names, SEO text |
| `src/assets/media/` | all images (the build makes WebP sizes up to the original's width) |

The wordmark font is set in ONE place: `--f-mark` in `src/styles/global.css` (the home motion's text canvas reads it from there). It is Instrument Serif for now.

## Develop locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321/gollshow-site/. Production build: `npm run build` (output in `dist/`), then `npm run preview`.

QA screenshots of every page type: `node scripts/qa/shots.mjs http://localhost:4321/gollshow-site/ _check` against a running dev server or preview. `node scripts/fx.mjs` regenerates the wash mask and the favicons.

---

## Moving the domain gollshow.com to this site

The site is served at `gollshow.github.io/gollshow-site` until you switch. Do the steps **in this order**, ideally in one sitting. Expect a short gap (minutes to a few hours) while DNS updates.

### 1. Disconnect the domain from Adobe Portfolio
Adobe Portfolio → **Edit your site** → **Settings** (gear) → **Domain Name** → remove / disconnect `gollshow.com` (and `www.gollshow.com`). Keep your Adobe account if you like; the old site stays reachable at its `*.myportfolio.com` address.

### 2. Change the DNS records at your domain registrar
Delete the records that point to Adobe (usually an `A` record to Adobe IPs and/or a `CNAME` for `www` ending in `myportfolio.com`), then add:

| Type | Name / Host | Value |
|---|---|---|
| `A` | `@` (gollshow.com) | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` (optional, IPv6) | `@` | `2606:50c0:8000::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8001::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8002::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8003::153` |
| `CNAME` | `www` | `gollshow.github.io` |

(Recommended, against domain takeover: GitHub → your profile **Settings** → **Pages** → **Add a domain** → `gollshow.com` → add the `TXT` record it shows, then **Verify**.)

### 3. Flip the one-line switch in this repository
In [`site.config.mjs`](./site.config.mjs) change

```js
export const CUSTOM_DOMAIN = '';
```

to

```js
export const CUSTOM_DOMAIN = 'gollshow.com';
```

and commit to `main` (on GitHub: open the file → pencil icon → edit → **Commit changes**). The build then uses `https://gollshow.com` as its address with no `/gollshow-site` prefix, writes the `CNAME` file GitHub Pages needs, and points the admin, sitemap and social previews at the new domain.

### 4. Turn on HTTPS
Repository **Settings → Pages**: the custom domain shows `gollshow.com` and, once DNS has propagated, "DNS check successful". Tick **Enforce HTTPS** (the certificate can take up to an hour to be issued; the box is greyed out until then).

Old Adobe addresses keep working: `/work`, `/home`, `/picture`, `/ttt`, `/contepastel`, `/music-1`, `/test`, `/yyy`, `/uuu` and `/willow-and-water-lily` redirect to the matching pages. (`/digital` is the same address on both sites.)

The admin then lives at **https://gollshow.com/admin/**. Your GitHub token keeps working.

---

## Repository map

```
site.config.mjs            domain switch (one line)
astro.config.mjs           Astro config, redirects from old addresses, sitemap
src/content.config.ts      content schema (tolerant of empty CMS fields)
src/pages/                 / (pigment) · /painting/ /conte-pastel/ /digital/ · /film/ · /film/<slug>/ · /music/ · /about/ · /contact/ · /admin/
src/layouts/Base.astro     head, ground + language pick, page transition
src/components/            Top (menu), Viewer, Lite (click-to-load embeds), T (EN/KR text)
src/scripts/               hero.ts (WebGL pigment), viewer.ts, chrome.ts (KR/EN switch, mobile menu)
src/lib/                   site.ts (settings, menu, UI words), art.ts, media.ts (images), embed.ts
src/pages/admin/           Sveltia CMS page (+ the save hook) and its generated config
docs/관리자-사용법.md        admin guide (Korean)
scripts/fx.mjs             wash mask sprite + favicons · scripts/qa/  screenshots and the live check
.github/workflows/         deploy.yml (Pages + live check), live-check.yml (browser check of the live site, by hand)
```
