<p align="center">
  <img src="./public/gitdeck-logo.svg" alt="GitDeck logo" width="250" height="250" />
</p>

# GitDeck — GitHub Profile README Studio

An interactive full-stack studio for designing, previewing, and exporting **self-contained animated SVG GitHub Profile READMEs** across **30 distinct themes** — complete with live GitHub profile synchronization, embedded custom typography, drag-and-drop card ordering, and a zero-dependency **GitHub Actions** auto-updater.

All generated cards are pure, standalone SVGs with embedded CSS animations, base64 avatars, optional custom accent color overrides, and embedded `@font-face` typography — meaning zero external image servers, zero broken badges, and crisp vector rendering in both GitHub Dark and GitHub Light modes (supporting both `#gh-dark-mode-only`/`#gh-light-mode-only` and `<picture>` auto-switching).

### Theme Showcase

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/previews/mixtape-hero.svg" alt="Mixtape C-90 theme hero preview" width="100%" /><br />
      <sub><strong>Mixtape</strong> · Classic C-90</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/previews/valorant-hero.svg" alt="Valorant HUD theme hero preview" width="100%" /><br />
      <sub><strong>Valorant</strong> · Protocol Crimson</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/previews/signal-hero.svg" alt="Living Signal telemetry theme hero preview" width="100%" /><br />
      <sub><strong>Living Signal</strong> · Midnight Blueprint</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/previews/ukiyoe-hero.svg" alt="Zen Ukiyo-e woodblock theme hero preview" width="100%" /><br />
      <sub><strong>Zen Ukiyo-e</strong> · Washi Vermilion</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/previews/chrono-hero.svg" alt="Swiss Chronograph watch theme hero preview" width="100%" /><br />
      <sub><strong>Swiss Chronograph</strong> · Slate Steel</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/previews/pixel-hero.svg" alt="Pixel Studio retro room theme hero preview" width="100%" /><br />
      <sub><strong>Pixel Studio</strong> · Midnight Room</sub>
    </td>
  </tr>
</table>

---

## Table of Contents

- [Features](#features)
- [30 Themes & Style Variants](#30-themes--style-variants)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Deploying an Exported README Bundle](#deploying-an-exported-readme-bundle)
- [GitHub Actions Auto-Update & Theme Rotation](#github-actions-auto-update--theme-rotation)
- [Adding a New Theme](#adding-a-new-theme)

---

## Features

- **32 Bespoke Themes & 77 Style Variants (Full Dark & Light Coverage):** Browse all 32 themes (77 style variants, with true Dark and Light palettes on every theme) in a filterable modal gallery by category, Dark/Light pairing, live search, and a **Surprise Me** random theme picker — with live SVG thumbnails generated lazily as cards scroll into view.
- **Adaptive GitHub Dark & Light Export:** Enable **Adaptive Light & Dark** in Style to export paired `dark/` and `light/` SVG bundles for any of the 32 themes across Markdown, ZIP bundles, and GitHub Actions — supporting both **GitHub Theme** (`#gh-dark-mode-only` / `#gh-light-mode-only` for unified card + clickable link switching) and **OS `<picture>`** media-query switching.
- **Light & Dark Studio UI with Custom Controls:** Switch the studio interface itself between Light and Dark themes right from the header (`localStorage`-persisted with OS preference fallback), paired with bespoke switches, checkboxes, selects, and color swatches across every inspector panel.
- **Mobile-Ready Studio Workspace:** Responsive across desktop, tablet, and phone with a scrollable navigation bar, a dedicated **Customize / Live Preview** switcher, a symmetrical 3×2 editor tab grid, and touch-friendly card controls.
- **Direct Preview Editing & Drag-and-Drop Reordering:** Click any card directly on the README canvas to jump straight to its inspector tab, drag cards to reorder them, or use the floating toolbar to move, hide, or download individual SVGs.
- **Custom Accent Color Overrides:** Override any theme's accent palette (per-theme or globally across all themes) with curated swatches, a color picker, or any hex code — automatically applied to every card and social link button.
- **One-Click Live GitHub Sync (Zero Config Required):** Enter any GitHub username to fetch profile details, avatar (base64-embedded for GitHub Camo compatibility), top repositories, size-weighted language distribution, 52-week contribution heatmap, current/longest streaks, and recent commit/PR activity via `/api/github/:username`. Uses GitHub's official GraphQL API for contributions and exact PR counts when `GITHUB_TOKEN` is set, falls back to public unauthenticated requests if a token is absent/expired, protects quota with bounded TTL caching + per-IP rate limiting, and flags unavailable stats cleanly instead of fabricating numbers.
- **Custom Font Embedding & Size Guard (All Themes):** Upload `.ttf`, `.otf`, `.woff`, or `.woff2` fonts directly into any theme (or globally across all themes) with configurable scope (`Headings`, `Labels`, or `All Text`) and an automatic **Skip embedding in link buttons** guard for fonts ≥ 300 KB.
- **Four-View Studio Workspace:**
  - **Preview:** Authentic GitHub repository README frame with Dark/Light backdrop toggle (live-previewing adaptive Dark/Light pairs), click-to-edit cards, and drag-and-drop ordering.
  - **Markdown:** Ready-to-copy `README.md` source kept 1:1 in sync with the preview.
  - **SVG Files:** Inspect and download each individual SVG card and theme-matched social link button.
  - **Auto-Update:** Configure scheduled GitHub Actions updates, GraphQL private contribution support, pinned repo syncing, and multi-theme auto-rotation.
- **Presets, Snapshots, JSON Backup & Safe Reset:** Auto-saves to `localStorage` (with quota warnings), saves named local snapshots, exports/imports full JSON backups (active config, snapshots, and favorites) or `studio-config.json` files, and protects template resets with a two-step confirmation.
- **One-Click ZIP Bundle Export:** Packages `README.md`, visible SVG cards (or `dark/` + `light/` folders in adaptive mode), themed link buttons, `SETUP.txt`, and an optional GitHub Actions auto-update kit (`.github/workflows/update-readme.yml`, `studio-config.json`, and a self-contained Node 20 `scripts/update-readme.mjs`).

---

## 32 Themes & Style Variants

| # | Theme | ID | Asset Folder | Cards | Style Variants |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | **Mixtape** | `mixtape` | `./mixtape/` | 6 | Classic C-90, Chrome Type II, TDK Crimson, Studio Mono, Daylight Deck |
| 2 | **Holo Card** | `holo` | `./holo/` | 5 | Prismatic Obsidian, Pearl Edition |
| 3 | **Metro** | `metro` | `./metro/` | 5 | Night Transit, Daylight Map |
| 4 | **Solar System** | `solar` | `./solar/` | 5 | Deep Space, Celestial Atlas |
| 5 | **Repo Galaxy** | `galaxy` | `./galaxy/` | 4 | Nebula Aurora, Amber Supernova, Celestial Ivory |
| 6 | **Pixel Studio** | `pixel` | `./pixel/` | 5 | Midnight Room, Amber Terminal, Sunlit Studio |
| 7 | **Living Signal** | `signal` | `./signal/` | 9 | Midnight Blueprint, Radar Emerald, Daylight Telemetry |
| 8 | **Cyber Circuit** | `circuit` | `./circuit/` | 5 | Cyberpunk, Obsidian PCB, Ceramic PCB |
| 9 | **Anime Studio** | `anime` | `./anime/` | 5 | Sakura Night, Manga Ink |
| 10 | **Valorant** | `valorant` | `./valorant/` | 5 | Protocol Crimson, Radianite Light, Rank Prestige (9 Competitive Ranks + Auto) |
| 11 | **GTA** | `gtavi` | `./gtavi/` | 5 | Vice Sunset, Leonida Night, Ocean Drive Day |
| 12 | **F1 Pit Wall** | `f1` | `./f1/` | 5 | Carbon Telemetry, Heritage Racing, Paddock White |
| 13 | **Classic OS** | `classicos` | `./classicos/` | 5 | Macintosh Classic, Phosphor CRT |
| 14 | **Vinyl Deck** | `vinyl` | `./vinyl/` | 5 | Warm Walnut, Midnight Pressing, Studio Ivory |
| 15 | **RPG Grimoire** | `grimoire` | `./grimoire/` | 5 | Obsidian Slate, Parchment Ink |
| 16 | **Broadsheet** | `broadsheet` | `./broadsheet/` | 5 | Archival Newsprint, Noir Edition |
| 17 | **Apollo Flight** | `apollo` | `./apollo/` | 5 | Flight Deck, Technical Blueprint, Mission Manual |
| 18 | **Swiss Chronograph** | `chrono` | `./chrono/` | 5 | Slate Steel, Ivory Dress Dial |
| 19 | **Zen Ukiyo-e** | `ukiyoe` | `./ukiyoe/` | 5 | Washi Vermilion, Sumi Indigo |
| 20 | **Architectural CAD** | `cad` | `./cad/` | 5 | Prussian Blueprint, Graphite Vellum |
| 21 | **Botanical Journal** | `botanical` | `./botanical/` | 5 | Archival Linen, Night Conservatory |
| 22 | **35mm Film Reel** | `cinema` | `./cinema/` | 5 | Noir Silver, Warm Kodak, Daylight Contact |
| 23 | **Boarding Pass** | `aviation` | `./aviation/` | 5 | Terminal Dark, Lounge Cream |
| 24 | **Bento Grid** | `bento` | `./bento/` | 5 | Midnight Dark, Clean Light |
| 25 | **Executive Dossier** | `dossier` | `./dossier/` | 7 | Midnight Radar, Daylight Blueprint |
| 26 | **Alpine Horizon** | `horizon` | `./horizon/` | 5 | Twilight Alpine, Alpine Sunrise |
| 27 | **Cyber Matrix** | `matrix` | `./matrix/` | 5 | Obsidian Matrix, Prism Blueprint |
| 28 | **Sketchbook** | `sketchbook` | `./sketchbook/` | 5 | Dot-Grid Paper, Chalkboard Dark |
| 29 | **Editorial Squares** | `squares` | `./squares/` | 12 | Crimson Dark, Crimson Light |
| 30 | **CRT Terminal** | `terminal` | `./terminal/` | 5 | CRT Dark, Paper TTY |
| 31 | **Aurora Glass** | `aurora` | `./aurora/` | 6 | Midnight Glass, Pearl Glass |
| 32 | **3D Commit City** | `commitcity` | `./commitcity/` | 5 | Night Skyline, Daylight Skyline |

---

## How It Works

### Architecture Overview

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                     Browser Studio (React 19 + Vite 8)                   │
│                                                                          │
│  InspectorPanel (Profile, Tracks, Genres, Activity, Style, Presets)      │
│         │                                                                │
│         ▼                                                                │
│  MixtapeConfig State (persisted to localStorage & optional #preset URL)  │
│         │                                                                │
│         ├──► generateActiveTemplateSvgs(config)                          │
│         │       ├─► Theme Generator (src/templates/<theme>/generator.ts) │
│         │       └─► Universal Custom Font Injector (customFont.ts)       │
│         │                                                                │
│         ├──► generateThemeLinkButtons(config)                            │
│         │       └─► Theme-matched SVG social buttons + custom font       │
│         │                                                                │
│         ├──► generateReadmeMarkdown(config)                              │
│         │       └─► GitHub-compatible Markdown referencing ./<folder>/   │
│         │                                                                │
│         └──► downloadTemplateZip(config)  (JSZip)                        │
│                 ├─► README.md + <folder>/*.svg + SETUP.txt               │
│                 └─► Auto-Update Kit: workflow YAML + studio-config.json  │
│                     + virtual:workflow-updater-script (esbuild bundle)   │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │ GET /api/github/:username
                                ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                     Backend Runtime (Express server.ts)                  │
│                                                                          │
│  • Security & CORS Middleware (server/middleware/security.ts)            │
│  • GitHub Sync Route (server/github/syncRoute.ts) + Per-IP Rate Limiter  │
│  • Shared Sync Service (server/github/syncProfile.ts) + TTL Cache        │
│      ├─► GitHub GraphQL + REST API: /users/:u, /repos, /events/public    │
│      │   (auto-falls back to public API if token is absent/expired)      │
│      ├─► Contributions Parser (server/github/contributions.ts)           │
│      └─► Avatar Fetcher -> base64 data URI (server/github/avatar.ts)     │
└──────────────────────────────────────────────────────────────────────────┘
```

### Core Pipelines

1. **Deterministic Pure-SVG Generation:**
   Every theme lives in `src/templates/<theme>/generator.ts` and converts `MixtapeConfig` into self-contained SVG strings (standard `860px` canvas width) using deterministic hashing for starfields/heatmaps and pure CSS `@keyframes` for motion (which can be disabled globally via `animateReels: false`).
2. **Universal Custom Font Injection (`src/templates/shared/customFont.ts`):**
   After a theme generates its raw SVGs, `generateActiveTemplateSvgs` checks `config.customFonts[templateId]` (or `config.customFonts.global`). When active, `applyCustomFontToSvg` embeds an inline `@font-face` block and rewrites matching `<text>` nodes according to the chosen scope (`display`, `all`, or `full`), optionally skipping link buttons (`skipLinkButtons`) to keep small badges lightweight.
3. **Build-Time Bundling of the GitHub Actions Updater (`vite.config.ts`):**
   A custom Vite plugin resolves `virtual:workflow-updater-script` by invoking `esbuild` on `scripts/github-action-entry.ts` — which reuses the same shared `server/github/syncProfile.ts` engine (including timeouts, GraphQL/pinned repos, repo ranking, language weighting, and error classification) alongside all 30 SVG generators and markdown generator. The resulting minified ESM bundle is embedded right inside the app so downloading a ZIP immediately delivers a zero-dependency `scripts/update-readme.mjs` ready for Node 20 in GitHub Actions.
4. **Exact Contribution Parsing (`server/github/contributions.ts`):**
   Prefers GitHub's official GraphQL API (`server/github/graphql.ts`) when a token is configured, and falls back to parsing `/users/:username/contributions` HTML when unauthenticated. Active days strictly require exact counts from GitHub's tooltips (or `data-count`) — if GitHub's markup shifts so exact counts cannot be read, the parser returns `available: false` instead of guessing numbers from color levels.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React |
| **Backend** | Node.js 22.18+, Express 4 (`server.ts`), security & CORS middleware, `tsx` |
| **Export & Bundling** | JSZip, `esbuild` (virtual workflow script bundler) |
| **SVG & Animation** | Self-contained SVG 1.1, inline CSS `@keyframes`, base64 data URIs (avatars & custom fonts) |

---

## Project Structure

<details>
<summary><strong>Browse project file tree</strong></summary>

```text
.
├── server.ts                          # Express entry point (PORT/3000, security headers, API CORS, Vite dev middleware, static dist/)
├── netlify.toml                       # Netlify publish config (Vite build, Node 22 esbuild functions, redirects & headers)
├── netlify/
│   └── functions/
│       └── github-sync.ts             # Netlify Functions v2 /api/github/:username handler sharing server/github/syncProfile.ts
├── server/
│   ├── middleware/
│   │   └── security.ts                # Security headers & same-origin / allowlisted /api/* CORS middleware
│   └── github/
│       ├── syncProfile.ts             # Shared GitHub sync service (GraphQL-first, public profile fields, TTL cache, 403/429 handling)
│       ├── workflowMerge.ts           # Modular config merge helper for GitHub Actions public profile & stats sync
│       ├── syncRoute.ts               # Express GET /api/github/:username route with per-IP rate limiting & cache headers
│       ├── graphql.ts                 # Official GitHub GraphQL contributions, status, social links, PRs & pinned repos fetcher
│       ├── cache.ts                   # Bounded in-memory TTL cache with in-flight request deduplication
│       ├── rateLimit.ts               # Bounded sliding-window per-IP rate limiter
│       ├── contributions.ts           # Best-effort HTML contributions parser with explicit availability flag
│       └── avatar.ts                  # HTTPS-allowlisted avatar fetcher & base64 data URI encoder
├── public/
│   └── gitdeck-logo.svg               # Animated GitDeck SVG brand mark & favicon
├── scripts/
│   ├── github-action-entry.ts         # Entry point bundled into zero-dep scripts/update-readme.mjs
│   ├── test-svgs.mjs                  # Automated SVG regression suite across all 32 themes & 77 variants
│   └── tests/                         # Node unit tests (contributions, sanitize, sync/cache/rate limit, workflow merge, security/CORS)
├── .github/
│   └── workflows/
│       └── ci.yml                     # GitHub Actions CI (npm install, lint, test, build on Node 22)
├── docs/
│   └── previews/                      # Static showcase hero SVGs embedded in README.md
├── src/
│   ├── App.tsx                        # Root studio state, mobile pane switcher, storage/error notices & exports
│   ├── main.tsx                       # React DOM mount
│   ├── index.css                      # Tailwind CSS v4 entry, hover animations & logo keyframes
│   ├── types/
│   │   └── studio.ts                  # Shared MixtapeConfig, TemplateId, palette, and workflow types
│   ├── utils/
│   │   └── clipboard.ts               # Resilient clipboard copy helper with DOM fallback
│   ├── config/
│   │   ├── adaptiveTheme.ts           # Dark/Light variant pair mappings for adaptive export
│   │   ├── defaultConfig.ts           # Default MixtapeConfig & storage key
│   │   ├── defaults.ts                # Barrel re-export for config modules
│   │   ├── languageColors.ts          # Dependency-free canonical GitHub language colors (UI + server + Actions)
│   │   ├── layoutHelpers.ts           # Card order, visibility, and strict social URL sanitization
│   │   ├── presets.ts                 # Palette presets for all 32 themes & Valorant rank tiers
│   │   ├── sanitize.ts                # Defensive config sanitization for imports & storage loads
│   │   ├── storage.ts                 # localStorage persistence & URL hash preset codec
│   │   ├── templates.ts               # Barrel assembling TEMPLATE_REGISTRY & TEMPLATE_LIST from modular category files
│   │   ├── templates/                 # Category modules (types, retroAudio, cosmosTech, gamingPop, editorialCraft)
│   │   └── themeCatalog.ts            # Category groupings, swatches, and style counts for Theme Gallery
│   ├── hooks/
│   │   └── useUiTheme.ts              # Light/Dark studio UI theme hook with localStorage persistence
│   ├── services/
│   │   └── githubClient.ts            # Frontend client for /api/github/:username & config merging
│   ├── templates/
│   │   ├── index.ts                   # Synchronous theme dispatcher for Node, Actions & tests
│   │   ├── asyncLoader.ts             # Per-theme dynamic chunk loader with in-memory caching for the browser studio
│   │   ├── shared/
│   │   │   ├── accentOverride.ts      # Theme-aware primary/bright/dim accent color remapper
│   │   │   ├── customFont.ts          # Universal @font-face SVG injector across all 32 themes & buttons
│   │   │   ├── linkButtons.ts         # Theme-matched SVG social link button generators & dimensions
│   │   │   ├── postProcess.ts         # Shared SVG render sanitization, accent tinting & custom font pipeline
│   │   │   └── svgUtils.ts            # Shared font stacks, XML escaping, color/avatar sanitization & formatting helpers
│   │   └── <theme>/generator.ts       # 30 self-contained theme SVG generator modules (lazy-loaded per theme)
│   ├── export/
│   │   ├── markdown.ts                # Generates README.md (standard, GitHub Theme adaptive, or OS <picture>)
│   │   ├── download.ts                # Lightweight single-file SVG & JSON/text download helpers
│   │   ├── bundle.ts                  # On-demand JSZip bundle builder (lazy-loaded on ZIP download)
│   │   └── workflow.ts                # GitHub Actions YAML, cron presets, studio-config.json & lazy updater script loader
│   └── components/
│       ├── ui/                        # StudioSwitch, StudioCheckbox, StudioSelect, StudioColorSwatch & accents
│       ├── layout/                    # StudioHeader, StudioFooter & GitDeckLogo
│       ├── preview/                   # ReadmePreview, InteractivePreviewCard, GalaxyReadmeBody, LinkButtonsRow
│       ├── inspector/                 # GitHubSyncForm, TemplateSelector, ThemeGalleryModal/Card, ResetConfirmButton, style/ & 6 tabs
│       └── export/                    # MarkdownExportView, SvgFilesView, WorkflowView & workflow/
├── index.html                         # HTML entry point & Google Fonts (Plus Jakarta Sans, DM Sans, JetBrains Mono)
├── vite.config.ts                     # Vite config + virtual:workflow-updater-script esbuild plugin
├── tsconfig.json                      # TypeScript configuration
└── .env.example                       # Environment variable template
```

</details>

---

## Getting Started

### Prerequisites

- **Node.js 22.18+** (declared in `package.json` `engines` for running `npm start` via native Node TypeScript ESM; **Node.js 20+** works for `npm run dev`, `npm run build`, and GitHub Actions)
- **npm** (or **bun**)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <your-repo-directory>

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables — auto-loaded from .env / .env.local
cp .env.example .env

# 4. Start the full-stack dev server on http://localhost:3000 (works on Windows, macOS & Linux)
npm run dev
```

### Production Build & Start (Node / Express)

In Node/Express production hosting, `server.ts` serves the compiled frontend from `dist/` alongside `/api/github/:username`. Always build `dist/` before starting the production server:

```bash
# 1. Build the production frontend bundle into dist/
npm run build

# 2. Start the Express server serving dist/ and /api/* on PORT (default 3000)
npm run start:prod
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Express (`server.ts`) with Vite middleware on `http://localhost:3000` (cross-platform, auto-loads `.env` / `.env.local`). |
| `npm run build` | Builds the production client bundle into `dist/` (and compiles the virtual workflow updater script). |
| `npm start` | Runs `server.ts` directly with Node (serves `dist/` when built, otherwise starts Vite dev middleware). |
| `npm run start:prod` | Runs `server.ts --prod` strictly against `dist/` (cross-platform; run `npm run build` first). |
| `npm run lint` | Runs strict TypeScript type-checking (`tsc --noEmit` with `"strict": true`). |
| `npm test` | Runs the automated SVG regression & hostile-input XML escaping suite (all 32 themes / 77 variants) plus Node unit & Express HTTP route tests for local env loading, contributions parsing, config sanitization, caching, rate limiting, `trust proxy`, client sync merge, and security/CORS headers. |
| `npm run clean` | Removes `dist` and compiled server artifacts (cross-platform). |

---

## Environment Variables

Copy `.env.example` to `.env` (or `.env.local` for machine-specific overrides — both are automatically loaded on startup) if you want a custom port, higher GitHub API rate limits, cross-origin API access, or reverse-proxy IP resolution:

```env
# Optional GitHub Personal Access Token to raise GitHub API rate limits
# from 60 req/hr (unauthenticated) to 5,000 req/hr and enable GraphQL contribution lookups.
GITHUB_TOKEN=""

# Optional server bind address and port (defaults to 0.0.0.0 and 3000)
HOST=""
PORT=""

# Optional comma-separated list of extra browser origins permitted to call /api/*
# (same-origin requests are always allowed; arbitrary cross-origin requests are blocked).
ALLOWED_ORIGINS=""

# Optional Express "trust proxy" setting (defaults to false so spoofed X-Forwarded-For /
# X-Forwarded-Host headers are ignored). Set to "1" when behind a single trusted reverse proxy.
TRUST_PROXY=""
```

> **Note:** `GITHUB_TOKEN` is completely optional. If missing, blank, or rejected (`401`), GitDeck automatically rolls back to GitHub's free unauthenticated public API so syncing works out of the box.

---

## API Reference

### `GET /api/github/:username`

Fetches and normalizes live GitHub data for the studio inspector.

- **Validation:** Rejects invalid usernames with `400 Bad Request`.
- **Rate Limits & Caching:** Enforces a per-IP sliding-window limit (`20 req/min`, returning `429` with `Retry-After`) and a 5-minute TTL response cache (`X-Cache: HIT|MISS`) inside the Express process. Both stores are in-memory per Node process (they reset on restart); multi-instance deployments should enforce shared limits and caching at the reverse proxy or edge layer and configure `TRUST_PROXY` accordingly.
- **Errors:** Returns `404` if the user does not exist, `429` if rate limits are hit, `403` for non-rate-limit GitHub authorization errors, `504` on upstream timeout, and `502`/`500` on upstream errors.
- **Response (`200 OK`):**
  ```json
  {
    "username": "octocat",
    "displayName": "The Octocat",
    "bio": "Building developer tools...",
    "location": "San Francisco",
    "role": "GitHub",
    "website": "https://github.blog",
    "twitter": "@github",
    "linkedin": "https://www.linkedin.com/in/octocat",
    "email": "octocat@github.com",
    "followers": 12400,
    "repoCount": 42,
    "totalStars": 3180,
    "yearsActive": 12,
    "pullRequests": 148,
    "recentCommits": ["repo-name: feat: add telemetry card"],
    "avatarDataUri": "data:image/png;base64,...",
    "tracks": [
      {
        "id": "track-1",
        "name": "repo-name",
        "description": "Repository description",
        "stars": 420,
        "language": "TypeScript",
        "languageColor": "#3178c6",
        "url": "https://github.com/octocat/repo-name"
      }
    ],
    "genres": [
      { "name": "TypeScript", "percent": 58, "color": "#3178c6" }
    ],
    "contributions": {
      "totalContributions": 1240,
      "currentStreak": 14,
      "longestStreak": 42,
      "weeklyBars": [12, 18, "... 52 weekly totals"]
    }
  }
  ```

---

## Deploying an Exported README Bundle

1. Open GitDeck, enter your GitHub username, click **Sync**, and customize your theme, palette, font, cards, and links.
2. Click **Download Bundle** in the top header. The downloaded ZIP contains:
   ```text
   <username>-<theme>-readme.zip
   ├── README.md
   ├── <theme>/
   │   ├── <card-1>.svg
   │   ├── ...
   │   └── link-*.svg
   ├── SETUP.txt
   ├── studio-config.json                 # (if Auto-Update is enabled)
   ├── scripts/update-readme.mjs          # (if Auto-Update is enabled)
   └── .github/workflows/update-readme.yml # (if Auto-Update is enabled)
   ```
3. Create (or open) your special GitHub profile repository at `https://github.com/<username>/<username>` (public repository matching your username).
4. Extract and push all files (including hidden `.github/`) to your repository root.

---

## GitHub Actions Auto-Update & Theme Rotation

When **Auto-Update** is enabled in the studio, the exported ZIP includes a standalone Node 20 updater with **zero npm dependencies**:

- **Schedules:** `Every 6 hours` (`0 */6 * * *`), `Every 12 hours` (`0 */12 * * *`), `Daily` (`0 0 * * *`), or `Weekly` (`0 0 * * 0`), plus manual `workflow_dispatch`.
- **Permissions:** In your profile repo, verify **Settings → Actions → General → Workflow permissions** allows **Read and write permissions** (the workflow also declares `permissions: { contents: write }`).
- **Optional Private Stats & Pinned Repos:** Add a repository secret named `GH_STATS_TOKEN` (a GitHub Personal Access Token with `read:user` scope) to pull GraphQL private contribution totals, exact pull request counts, and pinned repositories. Without it, the default `GITHUB_TOKEN` works automatically for public stats.
- **Granular Sync Toggles:** Choose independently whether scheduled runs refresh public profile details (display name, bio, location, role/status, website, email, and social links), stats, repositories/pinned repos, languages, recent commits, and avatar — while keeping your custom fonts, theme palette, and layout intact.
- **Theme Auto-Rotation:** Enable **Rotate Themes** and pick 2+ themes in your rotation pool; each scheduled run cycles to the next theme, regenerates its SVGs, and updates `README.md` automatically.
- **Local Dry-Run:** Test the updater locally without hitting GitHub APIs via:
  ```bash
  SKIP_GITHUB_FETCH=true node scripts/update-readme.mjs
  ```
- **Re-Editing Later:** Import `studio-config.json` from your profile repository back into **Presets → Import Config** in GitDeck anytime to tweak and re-export.

---

## Adding a New Theme

To add a 33rd theme to the studio:

1. **Types (`src/types/studio.ts`):** Add the new `TemplateId`, its `<Theme>StyleId` union, and config field on `MixtapeConfig`.
2. **Presets (`src/config/presets.ts`):** Define the theme's palette presets (`DualStylePreset` or custom preset record).
3. **Defaults & Sanitization (`src/config/defaultConfig.ts` & `src/config/sanitize.ts`):** Set the default style ID in `DEFAULT_MIXTAPE_CONFIG` and sanitize it in `sanitizeConfig`.
4. **Generator (`src/templates/<id>/generator.ts`):** Implement pure SVG card generators and export `generateAll<Theme>Svgs(config)`.
5. **Registration (`src/config/templates.ts`, `src/config/themeCatalog.ts` & `src/templates/index.ts`):** Register metadata, UI labels, catalog category/swatch, and `svgMeta` in `TEMPLATE_REGISTRY`, and wire the generator into `generateRawTemplateSvgs`.
6. **Social Buttons (`src/templates/shared/linkButtons.ts`):** Add a matching `generate<Theme>LinkButton` implementation so footer link buttons match the theme's aesthetic.
7. **Adaptive & Accent Support (`src/config/adaptiveTheme.ts` & `src/templates/shared/accentOverride.ts`):** Register the Dark/Light variant pair and primary accent hex tokens for the new theme.
8. **Verify:** Run `npm test`, `npm run lint`, and `npm run build` — the new theme will automatically inherit custom font injection, accent overrides, adaptive Dark/Light export, lazy Theme Gallery previews, direct click-to-edit/drag reordering, ZIP export, and GitHub Actions auto-updating.

---

## License

This project is licensed under the [MIT License](./LICENSE).

