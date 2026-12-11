# Kok Jun Qi — Portfolio website

Live site: **https://hub234jq.github.io** (GitHub Pages, repo `Hub234JQ/Hub234JQ.github.io`, branch `main`).

> **For AI assistants / new contributors:** read this whole file before editing.
> The site is plain HTML/CSS/JS with **no build step and no framework**. Content lives in
> two data files (`projects.js`, `volunteer.js`); pages are rendered from them by `script.js`.
> **Every change must be published** with `python publish.py "message"` — the owner expects
> the live site to always match this folder.

---

The homepage features three compact project cards. The full searchable collection lives in `work.html`. Each project’s `cardSummary` supplies the short card copy.

## 1. Folder map

| Path | What it is | Published? |
|---|---|---|
| `index.html` | Home page: hero, About, Work cards, Experience, "Beyond the code" (volunteering), Contact | ✅ |
| `project.html` | Project detail page — `project.html?id=<project id>` | ✅ |
| `volunteer.html` | Volunteering detail page + photo gallery/lightbox — `volunteer.html?id=<id>` | ✅ |
| `achievements.html` + `achievements.js` | Achievements page: story, award list, certifications, certificate photo gallery | ✅ |
| `favicon.svg`, `images/og.jpg` | Browser-tab icon and the 1200×630 link-preview image (LinkedIn/WhatsApp) | ✅ |
| `sitemap.xml`, `robots.txt` | For search engines — **add new detail-page URLs to `sitemap.xml`** | ✅ |
| `404.html` | Not-found page; also redirects deep links inside `/demos/*` back into the demo app | ✅ |
| `styles.css` | All styling (dark + light themes, CSS variables at the top) | ✅ |
| `theme.js` | Light/dark toggle (loaded in `<head>`; saves choice in localStorage `jq_theme`; `?theme=light` works too) | ✅ |
| `script.js` | All behaviour: renders cards & detail pages from the data files, nav, filters, lightbox, contact form | ✅ |
| `projects.js` | **Project content** (array `PROJECTS`) | ✅ |
| `volunteer.js` | **Volunteering content** (array `VOLUNTEER`) | ✅ |
| `images/` | `profile.jpg`, `og.jpg`, `projects/<id>.jpg` covers + `projects/<id>/01.jpg…` galleries, `volunteer/…`, `achievements/…` | ✅ |
| `assets/Kok_Jun_Qi_Resume.pdf` | Public resume (**phone number intentionally removed** — keep it that way) | ✅ |
| `demos/mustergo/`, `demos/sgen/` | Built, front-end-only demos of two team projects (see §6) | ✅ |
| `README.md` | This file (also published, so the GitHub repo explains itself) | ✅ |
| `publish.py` | One-step publish script (see §3) | ❌ |
| `optimize_images.py` | Makes `name.webp` + `name-sm.webp` copies of every image (run automatically by `publish.py`) | ❌ |
| `publish/` | Git clone of the live repo; `publish.py` fills it. **Don't edit by hand.** | (is the repo) |
| `demo-src/` | Source for rebuilding the demos (mock API layers, recorded data, tools) | ❌ |
| `COPY.md` | Rewritten text for the old Wix site | ❌ |
| `WIX_UPDATE.md` | **Task guide for an AI agent updating the Wix site** — status, remaining work, exact text, Wix UI tips | ❌ |
| `me.jpeg` | Original uncropped photo — private, never publish | ❌ |

Only the files listed in `SITE_FILES` / `SITE_DIRS` inside `publish.py` are ever published.
If you add a new top-level page or folder, add it there too.

## 2. Editing content

### Projects → `projects.js`
Each object in `PROJECTS` drives both the home "Work" card and `project.html?id=<id>`.

```js
{
  id: "mustergo",                  // unique, used in URLs and image paths
  title: "MusterGo",
  feature: true,                   // optional: wide card at the top of Work
  badge: "In progress",            // optional small label
  category: "web",                 // web | data | mobile | design  (drives the filter chips)
  year: "2026", place: "…", role: "…", team: "Team of 6",
  colors: ["#4f46e5", "#06b6d4"],  // gradient used when the cover image is missing
  summary: "One or two sentences (card + detail hero).",
  cardDetail: "Extra paragraph shown only on feature cards (HTML allowed: <strong>).",
  stack: ["React", "Node.js"],     // tags
  links: [{ label: "Try the interactive demo", url: "demos/mustergo/" }],  // buttons
  github: "https://github.com/…",  // optional GitHub button
  stats: [{ value: "25", label: "Permission keys" }],  // optional
  problem: "…", solution: "…",
  contributions: ["<strong>…</strong> …"],  // "What I did" bullets (HTML allowed)
  learned: "…", note: "…",
  gallery: [                       // optional screenshots → grid + full-screen viewer on the detail page
    { src: "images/projects/mustergo/01.jpg", caption: "Admin dashboard" }
  ],
  preview: {                       // optional: show the live site (or a video) inside the detail page
    note: "Shown under the preview.",
    versions: [{ label: "Live site", url: "https://…" }],   // 2+ versions → tabs (e.g. "2026 refresh" / "Original 2022")
    // phone: true,               // start in the phone-sized frame
    // video: true,               // YouTube: use https://www.youtube-nocookie.com/embed/<id> as url and the
    //                            // normal watch/shorts link as `open`; hides the desktop/phone switch
  }
}
```
Gallery images live in `images/projects/<id>/01.jpg, 02.jpg …`. Captions describe what the screen shows.
Cover image: `images/projects/<id>.jpg` (16:10, ~1280×800). If missing, a coloured placeholder shows.
Keep text **truthful** — only claims backed by the owner's code, resume or old portfolios.

### Volunteering → `volunteer.js`
Each object in `VOLUNTEER` drives a "Beyond the code" card and `volunteer.html?id=<id>`.
Photos are numbered files: `images/volunteer/<id>/01.jpg`, `02.jpg`, … and `photos: <count>`.
`captions` is an array in the same order (use `""` for none). Card cover: `images/volunteer/<id>.jpg`.
**Don't put street addresses in captions** (some photos are at care homes).

### Achievements → `achievements.js`
Story, grouped award list, certifications, and certificate captions. Photos: `images/achievements/01.jpg…`
in the same order as `certificates`; cover `images/achievements.jpg`. Award years must match the certificate photos.
If you change the award counts, also update the short list in `index.html` ("Beyond the code" → Achievements).

### Other text
Hero, About, Experience timeline, toolkit, certifications, the short award list and contact are plain HTML in `index.html`.

### Shared UI pieces (in `script.js`)
- `media(item, cls, src, alt)` — image with a coloured gradient fallback if the file is missing.
- `galleryHTML(items, title, word)` + `mountLightbox(items, title)` — **one horizontal, swipeable row** (same-height photos, ‹ › buttons on desktop) and full-screen viewer
  (← → / Esc keys, focus returns to the clicked photo). Used by project, volunteer and achievements pages.

- `previewHTML(p)` + `mountPreview(p)` — "Live preview" panel (browser-style frame, desktop/phone switch, version tabs).
  Fullscreen button (real browser fullscreen, Esc exits; full-window fallback where unsupported, Esc/Exit closes).
  `reloadOnResize: true` reloads the iframe on Desktop/Phone switch (MusterGo picks its layout by width).
  **Click-to-load**: no iframe exists until the visitor presses play, so it costs nothing on page load. Only embed sites
  that allow framing (the owner's own `hub234jq.github.io/*` sites and YouTube do; GitHub README pages are not apps).
- `openPreviewModal(p, ver)` — near-full-screen pop-up with the same preview (tabs, Desktop/Phone, Fullscreen, New tab, Esc to close).
  Any link with `data-preview="<id>" data-pver="<n>"` opens it on a normal click (Ctrl/middle-click still opens a new tab).
  Card + detail-page links get these attributes automatically when their URL matches a `preview.versions` entry.
- Contact form: submits via `mailto:` (no backend), copies the message to the clipboard and explains the fallback.
- Detail-page containers (`#project-detail` etc.) have a `min-height` so the JS-rendered content doesn't cause layout shift.

### Testing (what was used to verify the site)
Scripts in `tests/` (not published; see CODEX_HANDOFF.md §5): puppeteer-core + Edge for a page × size × theme matrix (overflow, broken images,
console errors, tap-target size), an interaction run (theme toggle, filters, lightbox, previews, menu, form) and a
demo run (MusterGo / SGEN flows); Lighthouse for performance/a11y/SEO.

### Images
Add **.jpg/.png** files only (long edge ≤ 1600 px). Pages actually load WebP copies (`name.webp`, `name-sm.webp`)
that `optimize_images.py` generates — `publish.py` runs it for you; for a local preview run `python optimize_images.py` first.
Never edit the `.webp` files by hand.

## 3. Publishing (always do this after a change)

```bash
python publish.py "Short description of the change"
```
- Requires `git` and push access to `Hub234JQ/Hub234JQ.github.io` (Git Credential Manager is set up on the owner's laptop).
- It adds `?v=<timestamp>` to CSS/JS links so browsers load the new version immediately.
- Live about 1 minute later. Verify by opening https://hub234jq.github.io (Ctrl+F5 if needed).

**Preview locally** before publishing: `python -m http.server 5600` in this folder, then open http://localhost:5600.
(Don't open `index.html` as a file — some browsers block the data scripts.)

## 4. Privacy & safety rules
- Public resume must **not** contain the phone number. The original (with phone) is kept outside this folder for job applications.
- Never publish `me.jpeg`, `.env` files, tokens, or anything from `demo-src/`.
- Demos must stay **fully mocked** — no real backend URLs, database strings or API keys. Scan before publishing:
  `grep -rE "sk-ant|AKIA|postgres(ql)?://|neon\.tech|eyJ[A-Za-z0-9_-]{10,}\." demos/` should print nothing.
- Team projects (MusterGo, SGEN, ShopSphere) credit the team; only claim the owner's own part.

## 5. Design notes
- Dark theme by default; tokens in `:root` at the top of `styles.css` (`--accent` purple, `--accent-2` cyan).
  The light theme overrides the same tokens under `[data-theme="light"]` (bottom of `styles.css`) — use the tokens
  (`--text`, `--text-2`, `--muted`, `--surface`…) rather than hard-coded colours so both themes keep working.
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels) via Google Fonts.
- Elements with class `reveal` fade in on scroll (IntersectionObserver in `script.js`).
- Responsive breakpoints at 960 px and 720 px.

## 6. The interactive demos (`demos/`)
`demos/mustergo/` and `demos/sgen/` are production builds of the real team front ends, with a
"demo mode" layer that answers every API call from **recorded responses** (a local run of the real
backend with fictional seed data). No server, database or keys.

- `mockApi.js` overrides `window.fetch` and replays `recorded.json`.
- `state.js` makes writes show up on screen by editing the in-memory recordings: MusterGo check-ins, undo,
  resets, delegate edits/additions/deletions, resolving/logging issues, announcements; SGEN posts, likes,
  comments, event interest, joining.
  MusterGo saves its fictional demo state in `localStorage` on that browser only; visitors have separate
  copies. Use Try my logic → Reset demo data to restore the original sample. SGEN keeps its existing
  behavior: a reload starts from the recorded data (joins last for the tab in `sessionStorage`).
- MusterGo on a phone (≤768px wide): `mockApi.js` sets `mg_ui_mode` from the screen width (the real app does this at login)
  and sends `/` and `/dashboard` to `/mobile`; the guide then uses `phoneSteps` / `phoneNote` instead of `steps`.
- `guide.js` (same file in both) adds the "Demo · Open guide" pill and a "try this" panel that opens on the
  first visit (localStorage keys `mg_demo_guide_seen` / `sgen_demo_guide_seen`). Steps are set in `mockApi.js`.

To rebuild one (only needed if the app's front end changes):
1. Clone the app repo (MusterGo: `Croptics/VJMDynamics-NYP-x-SCCCI-`, SGEN: `Generic-Inc/SGEN`).
2. Copy `demo-src/<app>/` files (`mockApi.js`, `state.js`, `guide.js`, `recorded.json`, and for SGEN `fakeSocket.js` + `vite.demo.config.js`) into the front end's `src/demo/`.
   Import `./demo/mockApi.js` first in `main.jsx` and give `<BrowserRouter>` `basename={import.meta.env.BASE_URL.replace(/\/$/, "")}`
   (`demo-src/sgen/patch_sgen.py` shows the exact patches, incl. fixing hard-coded `window.location.href = "/…"`).
3. Build with the base path, e.g. `npx vite build --base /demos/mustergo/ --outDir dist-demo`
   (on Git Bash prefix with `MSYS_NO_PATHCONV=1`, otherwise the base becomes a Windows path).
4. Replace `demos/<app>/` with `dist-demo/`, and re-add the redirect script at the top of its `index.html` `<head>`:
   `<script>(function(){var q=new URLSearchParams(location.search),r=q.get("redirect");if(r){history.replaceState(null,"",location.pathname.replace(/\/$/,"")+r);}})();</script>`
5. To refresh the recorded data: `demo-src/tools/recorder.mjs` (recording proxy), `crawl.mjs`, `mustergo-seed.mjs`.
   Run the backend against a **local, throwaway database only** — never the real Neon database.

## 7. Related
- Old sites (being retired): Wix `kokjunqi.wixsite.com/kokjunqi`, WordPress `portfoliokokjunqi.wordpress.com`.
  To update Wix, follow `WIX_UPDATE.md`.
- GitHub: https://github.com/Hub234JQ · LinkedIn: https://www.linkedin.com/in/jun-qi-kok-928b70263/
