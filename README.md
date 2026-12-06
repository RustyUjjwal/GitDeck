<p align="center">
  <img src="./public/gitdeck-logo.svg" alt="GitDeck logo" width="96" height="96" />
</p>

# GitDeck — GitHub Profile README Studio

An interactive full-stack studio for designing, previewing, and exporting **self-contained animated SVG GitHub Profile READMEs** across **23 distinct themes** — complete with live GitHub profile synchronization, embedded custom typography, drag-and-drop card ordering, and a zero-dependency **GitHub Actions** auto-updater.

All generated cards are pure, standalone SVGs with embedded CSS animations, base64 avatars, optional custom accent color overrides, and embedded `@font-face` typography — meaning zero external image servers, zero broken badges, and crisp vector rendering in both GitHub Dark and GitHub Light modes (including optional `<picture>` auto-switching).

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
- [23 Themes & Style Variants](#23-themes--style-variants)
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

- **23 Bespoke Themes & Visual Theme Gallery:** Browse all 23 themes (49+ style variants) in a filterable modal gallery by category, Dark/Light pairing, and live search — with real-time SVG thumbnails rendered using your own profile data.
- **Adaptive GitHub Dark & Light Export (`<picture>`):** Enable **Adaptive Light & Dark** in Style to export paired `dark/` and `light/` SVG bundles wrapped in GitHub-native `<picture><source media="(prefers-color-scheme: dark)">` markup across Markdown, ZIP bundles, and GitHub Actions.
- **Direct Preview Editing & Drag-and-Drop Reordering:** Click any card directly on the README canvas to jump straight to its inspector tab, drag cards to reorder them, or use the hover toolbar to move, hide, or download individual SVGs.
- **Custom Accent Color Overrides:** Override any theme's accent palette (per-theme or globally across all themes) with curated swatches, a color picker, or any hex code — automatically applied to every card and social link button.
- **One-Click Live GitHub Sync:** Enter any GitHub username to fetch profile details, avatar (base64-embedded for GitHub Camo compatibility), top repositories, size-weighted language distribution, 52-week contribution heatmap, current/longest streaks, and recent commit/PR activity via `/api/github/:username`.
- **Custom Font Embedding (All Themes):** Upload `.ttf`, `.otf`, `.woff`, or `.woff2` fonts directly into any theme (or apply globally across all themes) with configurable scope (`Headings`, `Labels`, or `All Text`). Fonts are embedded inline as `@font-face` data URIs inside every generated SVG card and link button.
- **Four-View Studio Workspace:**
  - **Preview:** Authentic GitHub repository README frame with Dark/Light backdrop toggle (live-previewing adaptive Dark/Light pairs), click-to-edit cards, and drag-and-drop ordering.
  - **Markdown:** Ready-to-copy `README.md` source kept 1:1 in sync with the preview.
  - **SVG Files:** Inspect and download each individual SVG card and theme-matched social link button.
  - **Auto-Update:** Configure scheduled GitHub Actions updates, GraphQL private contribution support, pinned repo syncing, and multi-theme auto-rotation.
- **Presets & Shareable Links:** Auto-saves to `localStorage`, generates URL-hash share links (`#preset=...`), and exports/imports `studio-config.json` so you can restore and re-edit your repository setup anytime.
- **One-Click ZIP Bundle Export:** Packages `README.md`, visible SVG cards (or `dark/` + `light/` folders in adaptive mode), themed link buttons, `SETUP.txt`, and an optional GitHub Actions auto-update kit (`.github/workflows/update-readme.yml`, `studio-config.json`, and a self-contained Node 20 `scripts/update-readme.mjs`).

---

## 23 Themes & Style Variants

| # | Theme | ID | Asset Folder | Cards | Style Variants |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | **Mixtape** | `mixtape` | `./mixtape/` | 6 | Classic C-90, Chrome Type II, TDK Crimson, Studio Mono |
| 2 | **Holo Card** | `holo` | `./holo/` | 5 | Prismatic Obsidian, Pearl Edition |
| 3 | **Metro** | `metro` | `./metro/` | 5 | Night Transit, Daylight Map |
| 4 | **Solar System** | `solar` | `./solar/` | 5 | Deep Space, Celestial Atlas |
| 5 | **Repo Galaxy** | `galaxy` | `./galaxy/` | 4 | Nebula Aurora, Amber Supernova |
| 6 | **Pixel Studio** | `pixel` | `./pixel/` | 5 | Midnight Room, Amber Terminal |
| 7 | **Living Signal** | `signal` | `./signal/` | 9 | Midnight Blueprint, Radar Emerald |
| 8 | **Cyber Circuit** | `circuit` | `./circuit/` | 5 | Cyberpunk, Obsidian PCB |
| 9 | **Anime Studio** | `anime` | `./anime/` | 5 | Sakura Night, Manga Ink |
| 10 | **Valorant** | `valorant` | `./valorant/` | 5 | Protocol Crimson, Radianite Light, Rank Prestige (9 Competitive Ranks + Auto) |
| 11 | **GTA** | `gtavi` | `./gtavi/` | 5 | Vice Sunset, Leonida Night |
| 12 | **F1 Pit Wall** | `f1` | `./f1/` | 5 | Carbon Telemetry, Heritage Racing |
| 13 | **Classic OS** | `classicos` | `./classicos/` | 5 | Macintosh Classic, Phosphor CRT |
| 14 | **Vinyl Deck** | `vinyl` | `./vinyl/` | 5 | Warm Walnut, Midnight Pressing |
| 15 | **RPG Grimoire** | `grimoire` | `./grimoire/` | 5 | Obsidian Slate, Parchment Ink |
| 16 | **Broadsheet** | `broadsheet` | `./broadsheet/` | 5 | Archival Newsprint, Noir Edition |
| 17 | **Apollo Flight** | `apollo` | `./apollo/` | 5 | Flight Deck, Technical Blueprint |
| 18 | **Swiss Chronograph** | `chrono` | `./chrono/` | 5 | Slate Steel, Ivory Dress Dial |
| 19 | **Zen Ukiyo-e** | `ukiyoe` | `./ukiyoe/` | 5 | Washi Vermilion, Sumi Indigo |
| 20 | **Architectural CAD** | `cad` | `./cad/` | 5 | Prussian Blueprint, Graphite Vellum |
| 21 | **Botanical Journal** | `botanical` | `./botanical/` | 5 | Archival Linen, Night Conservatory |
| 22 | **35mm Film Reel** | `cinema` | `./cinema/` | 5 | Noir Silver, Warm Kodak |
| 23 | **Boarding Pass** | `aviation` | `./aviation/` | 5 | Terminal Dark, Lounge Cream |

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
│                     Express Backend (server.ts :3000)                    │
│                                                                          │
│  • Mounts Vite dev middleware in dev; serves static dist/ in production  │
│  • /api/github/:username (server/github/syncRoute.ts)                    │
│      ├─► GitHub REST API: /users/:u, /repos, /events/public              │
│      ├─► Contributions Parser (server/github/contributions.ts)           │
│      └─► Avatar Fetcher -> base64 data URI (server/github/avatar.ts)     │
└──────────────────────────────────────────────────────────────────────────┘
```

### Core Pipelines

1. **Deterministic Pure-SVG Generation:**
   Every theme lives in `src/templates/<theme>/generator.ts` and converts `MixtapeConfig` into self-contained SVG strings (standard `860px` canvas width) using deterministic hashing for starfields/heatmaps and pure CSS `@keyframes` for motion (which can be disabled globally via `animateReels: false`).
2. **Universal Custom Font Injection (`src/templates/shared/customFont.ts`):**
   After a theme generates its raw SVGs, `generateActiveTemplateSvgs` checks `config.customFonts[templateId]` (or `config.customFonts.global`). When active, `applyCustomFontToSvg` embeds an inline `@font-face` block and rewrites matching `<text>` nodes according to the chosen scope (`display`, `all`, or `full`).
3. **Build-Time Bundling of the GitHub Actions Updater (`vite.config.ts`):**
   A custom Vite plugin resolves `virtual:workflow-updater-script` by invoking `esbuild` on `scripts/github-action-entry.ts` (including all 23 SVG generators, markdown generator, and GitHub sync helpers). The resulting minified ESM bundle is embedded right inside the app so downloading a ZIP immediately delivers a zero-dependency `scripts/update-readme.mjs` ready for Node 20 in GitHub Actions.
4. **Live Contribution Parsing (`server/github/contributions.ts`):**
   Parses GitHub's public `/users/:username/contributions` calendar HTML into a 52-week array, total contribution count, current streak, and longest streak — requiring no OAuth or API token for public profiles, while the GitHub Actions script also supports GitHub GraphQL when `GH_STATS_TOKEN` is provided.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React |
| **Backend** | Node.js 20+, Express 4, `tsx` |
| **Export & Bundling** | JSZip, `esbuild` (virtual workflow script bundler) |
| **SVG & Animation** | Self-contained SVG 1.1, inline CSS `@keyframes`, base64 data URIs (avatars & custom fonts) |

---

## Project Structure

```text
.
├── server.ts                          # Express server entry point (port 3000 + Vite middleware / static dist)
├── server/
│   └── github/
│       ├── syncRoute.ts               # GET /api/github/:username aggregation endpoint
│       ├── contributions.ts           # GitHub contributions calendar HTML parser & streak calculator
│       └── avatar.ts                  # Fetches & base64-encodes GitHub user avatars
├── scripts/
│   ├── github-action-entry.ts         # Entry point bundled into zero-dep scripts/update-readme.mjs
│   └── test-svgs.mjs                  # Automated SVG regression test runner (npm test)
├── docs/
│   └── previews/                      # Static showcase hero SVGs embedded in README.md
├── src/
│   ├── App.tsx                        # Root studio state, URL hash sync, workspace switcher & export handlers
│   ├── main.tsx                       # React DOM mount
│   ├── index.css                      # Tailwind CSS v4 entry & typography tokens
│   ├── types/
│   │   └── studio.ts                  # Shared MixtapeConfig, TemplateId, palette, and workflow types
│   ├── config/
│   │   ├── adaptiveTheme.ts           # Dark/Light variant pair mappings for <picture> adaptive export
│   │   ├── defaults.ts                # Default config, localStorage persistence, URL hash codec, sanitization
│   │   ├── presets.ts                 # Palette presets for all 23 themes & Valorant rank tiers
│   │   └── templates.ts               # TEMPLATE_REGISTRY (metadata, UI labels, card manifests for all 23 themes)
│   ├── services/
│   │   └── githubClient.ts            # Frontend client for /api/github/:username & config merging
│   ├── templates/
│   │   ├── index.ts                   # Theme dispatcher, accent override & custom font hooks, preview helper
│   │   ├── shared/
│   │   │   ├── accentOverride.ts      # Theme-aware primary/bright/dim accent color remapper
│   │   │   ├── customFont.ts          # Universal @font-face SVG injector across all 23 themes & buttons
│   │   │   ├── linkButtons.ts         # Theme-matched SVG social link button generators
│   │   │   └── svgUtils.ts            # Shared XML escaping and SVG formatting helpers
│   │   └── <theme>/generator.ts       # 23 self-contained theme SVG generator modules
│   ├── export/
│   │   ├── markdown.ts                # Generates README.md (standard or adaptive <picture> markup)
│   │   ├── bundle.ts                  # JSZip bundle builder (README, SVGs, dark/light pairs, workflow kit)
│   │   └── workflow.ts                # GitHub Actions YAML, cron presets, and studio-config.json generator
│   └── components/
│       ├── layout/StudioHeader.tsx    # Top navigation bar & Download Bundle action
│       ├── preview/                   # ReadmePreview (click-to-edit + drag reorder), GalaxyReadmeBody, LinkButtonsRow
│       ├── inspector/                 # GitHubSyncForm, TemplateSelector, ThemeGalleryModal, 6 editor tabs
│       └── export/                    # MarkdownExportView, SvgFilesView, WorkflowView
├── index.html                         # HTML entry point & Google Fonts (Plus Jakarta Sans, DM Sans, JetBrains Mono)
├── vite.config.ts                     # Vite config + virtual:workflow-updater-script esbuild plugin
├── tsconfig.json                      # TypeScript configuration
└── .env.example                       # Environment variable template
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (recommended LTS)
- **npm** (or **bun**)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <your-repo-directory>

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables
cp .env.example .env

# 4. Start the full-stack dev server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Express (`server.ts`) with Vite middleware in development mode on port `3000`. |
| `npm run build` | Builds the production client bundle into `dist/` (and compiles the virtual workflow updater script). |
| `npm start` | Runs `server.ts` directly with Node (`NODE_ENV=production` serves `dist/`). |
| `npm run lint` | Runs strict TypeScript type-checking (`tsc --noEmit`). |
| `npm test` | Runs the automated SVG regression suite across all 23 themes, style variants, accent/font hooks, and adaptive `<picture>` exports. |
| `npm run clean` | Removes `dist` and compiled server artifacts. |

---

## Environment Variables

Copy `.env.example` to `.env` if you want higher GitHub API rate limits during local profile sync:

```env
# Optional GitHub Personal Access Token to raise GitHub REST API rate limits
# from 60 req/hr (unauthenticated) to 5,000 req/hr for live profile sync.
GITHUB_TOKEN=""

# Optional hosted URL reference.
APP_URL="http://localhost:3000"
```

> **Note:** `GITHUB_TOKEN` is completely optional. Unauthenticated syncing works out of the box for any public GitHub profile up to GitHub's standard public rate limit.

---

## API Reference

### `GET /api/github/:username`

Fetches and normalizes live GitHub data for the studio inspector.

- **Validation:** Rejects invalid usernames with `400 Bad Request`.
- **Rate Limits / Errors:** Returns `404` if the user does not exist, `429` if GitHub API rate limits are hit, and `502`/`500` on upstream errors.
- **Response (`200 OK`):**
  ```json
  {
    "username": "octocat",
    "displayName": "The Octocat",
    "bio": "Building developer tools...",
    "location": "San Francisco",
    "role": "GitHub",
    "website": "https://github.blog",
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
- **Granular Sync Toggles:** Choose independently whether scheduled runs refresh stats, repositories/pinned repos, languages, recent commits, and avatar — while keeping your custom bio, fonts, and layout untouched.
- **Theme Auto-Rotation:** Enable **Rotate Themes** and pick 2+ themes in your rotation pool; each scheduled run cycles to the next theme, regenerates its SVGs, and updates `README.md` automatically.
- **Local Dry-Run:** Test the updater locally without hitting GitHub APIs via:
  ```bash
  SKIP_GITHUB_FETCH=true node scripts/update-readme.mjs
  ```
- **Re-Editing Later:** Import `studio-config.json` from your profile repository back into **Presets → Import Config** in GitDeck anytime to tweak and re-export.

---

## Adding a New Theme

To add a 24th theme to the studio:

1. **Types (`src/types/studio.ts`):** Add the new `TemplateId`, its `<Theme>StyleId` union, and config field on `MixtapeConfig`.
2. **Presets (`src/config/presets.ts`):** Define the theme's palette presets (`DualStylePreset` or custom preset record).
3. **Defaults (`src/config/defaults.ts`):** Set the default style ID in `DEFAULT_MIXTAPE_CONFIG` and sanitize it in `sanitizeConfig`.
4. **Generator (`src/templates/<id>/generator.ts`):** Implement pure SVG card generators and export `generateAll<Theme>Svgs(config)`.
5. **Registration (`src/config/templates.ts` & `src/templates/index.ts`):** Register metadata, UI labels, and `svgMeta` in `TEMPLATE_REGISTRY`, and wire the generator into `generateRawTemplateSvgs`.
6. **Social Buttons (`src/templates/shared/linkButtons.ts`):** Add a matching `generate<Theme>LinkButton` implementation so footer link pills match the theme's aesthetic.
7. **Adaptive & Accent Support (`src/config/adaptiveTheme.ts` & `src/templates/shared/accentOverride.ts`):** Register the Dark/Light variant pair and primary accent hex tokens for the new theme.
8. **Verify:** Run `npm test`, `npm run lint`, and `npm run build` — the new theme will automatically inherit custom font injection, accent overrides, adaptive `<picture>` export, Theme Gallery previews, direct click-to-edit/drag reordering, ZIP export, and GitHub Actions auto-updating.
