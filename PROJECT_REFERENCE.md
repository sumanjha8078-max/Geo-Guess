# GeoGuess (`geo-guess`) — Project Reference & Codebase Analysis

> Living reference document tracking repository contents, architecture, implemented features, fixes, verification results, and pending/future work.

---

## 1. Project Overview & Stack

- **Package Name:** `geo-guess` (`v0.1.0`, `private: true`)
- **Concept:** Single-player 5-round geography guessing game. Players configure movement mode and round timer on the landing page, view a street-level panorama (Mapillary) or satellite aerial view fallback (ESRI + Leaflet), place a pin on a world map, review each round's guess vs. actual pin on a result map, and receive a 5-round summary with a medal (`Platinum`, `Gold`, `Silver`, `Bronze`).

### Dependencies (`package.json`)

| Package | Version | Role |
| --- | --- | --- |
| `next` | `16.4.6` | App Router framework (with Cache Components & Partial Prefetching) |
| `react` / `react-dom` | `19.3.0` | UI runtime |
| `zustand` | `^5.0.15` | Client-side game state store |
| `framer-motion` | `^14.2.0` | Animations on landing, round result, and final summary screens |
| `leaflet` | `^1.9.4` | Map engine (guess map, result maps, and satellite fallback view) |
| `react-leaflet` | `^5.0.0` | React bindings for Leaflet (`GuessMap` & `ResultMap`) |
| `mapillary-js` | `^4.1.2` | WebGL street-level panorama viewer |
| `tailwindcss` | `^4` | Utility CSS (`@import "tailwindcss";` + `@theme inline`) |
| `@tailwindcss/turbopack` | `^4` | Turbopack CSS loader configured in `next.config.ts` |
| `typescript` | `^5` | Type checking (`strict: true`) |
| `eslint` / `eslint-config-next` | `^9` / `16.4.6` | Linting (`core-web-vitals` + `typescript`) |

### NPM Scripts

- `npm run dev` — `next dev`
- `npm run build` — `next build`
- `npm run start` — `next start`
- `npm run lint` — `eslint`

### Environment Variables (`.env.local.example`)

```env
NEXT_PUBLIC_MAPILLARY_TOKEN=
```

- Optional. Without `NEXT_PUBLIC_MAPILLARY_TOKEN`, `PanoramaViewer` automatically falls back to Leaflet + ESRI World Imagery satellite tiles.
- Currently no `.env.local` file exists in the workspace.

---

## 2. Configuration & Next.js 16.4 Specifics

### `next.config.ts`

```ts
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};
```

- **Local Next.js Docs:** `AGENTS.md` requires checking `node_modules/next/dist/docs/` before writing Next.js code because `16.4.0` differs from older Next.js conventions.
- **`cacheComponents: true` & `partialPrefetching: true`:**
  - `cacheComponents` enables Component/Function caching (`use cache`, `cacheLife`, `cacheTag`), makes Partial Prerendering (PPR) the default, requires the Node.js runtime (not `runtime = 'edge'`), and uses React's `<Activity>` component during client-side navigation.
  - **`<Activity>` navigation behavior:** Instead of unmounting pages on navigation, Next.js hides up to 3 recently visited routes (`display: none`), preserving component/DOM state while cleaning up and recreating Effects across hide/show transitions. `src/app/page.tsx` uses a `useLayoutEffect` cleanup to reset `showSetup` back to `false` when navigating away.
- **`tsconfig.json`:** `target: "ES2017"`, `strict: true`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, path alias `@/* -> ./src/*`.
- **`eslint.config.mjs`:** ESLint 9 flat config extending `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, ignoring `.next/**`, `out/**`, `build/**`, `next-env.d.ts`.

---

## 3. Repository Structure & File Inventory

```text
Geo_Guess/
├── AGENTS.md                        # Next.js 16.4 agent instructions (auto-maintained by next dev)
├── PROJECT_REFERENCE.md             # This project reference & implementation log
├── .env.local.example               # Documents NEXT_PUBLIC_MAPILLARY_TOKEN (ignored by .gitignore .env*)
├── .gitignore                       # Ignores node_modules, .next, out, build, .env*, next-env.d.ts
├── eslint.config.mjs                # ESLint 9 flat config
├── next.config.ts                   # Next.js 16.4 config (cacheComponents, partialPrefetching, turbopack)
├── next-env.d.ts                    # References .next/types/routes.d.ts & root-params.d.ts
├── package.json / package-lock.json # Dependencies & scripts
├── README.md                        # Default create-next-app README
├── tsconfig.json                    # TypeScript configuration
├── public/                          # Default starter SVGs (file.svg, globe.svg, next.svg, vercel.svg, window.svg)
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css              # Tailwind v4 theme tokens, Leaflet/Mapillary CSS overrides, animations
    │   ├── layout.tsx               # RootLayout (LayoutProps<"/">), Geist fonts, Leaflet 1.9.4 CSS CDN link
    │   ├── page.tsx                 # Landing & game settings screen (navigates to /game)
    │   └── game/
    │       └── page.tsx             # Active 5-round game route (/game)
    ├── components/
    │   └── game/
    │       ├── FinalResult.tsx      # 5-round end-of-game summary, medal, overview map, replay/home actions
    │       ├── GameHUD.tsx          # Top HUD bar (Next <Link> logo, round dots 1-5, clock/timeout, score)
    │       ├── GuessMap.tsx         # Collapsible CARTO dark_all react-leaflet map for placing guess pin
    │       ├── PanoramaViewer.tsx   # Mapillary GL street-level viewer + ESRI satellite fallback
    │       ├── ResultMap.tsx        # Shared Leaflet result map (guess vs actual pins + dashed polylines + bounds fit)
    │       └── RoundResult.tsx      # Post-round reveal card with ResultMap, score bar, distance, time, Next button
    ├── lib/
    │   ├── locations.ts             # 120 curated global locations + Fisher-Yates getRandomLocations()
    │   ├── mapConfig.ts             # Shared CARTO/ESRI tile URLs + SSR-safe Leaflet DivIcon factory
    │   ├── mapillary.ts             # Mapillary Graph API nearby image lookup + env token helper
    │   └── scoring.ts               # Haversine distance, exponential decay scoring, formatters
    ├── store/
    │   └── gameStore.ts             # Zustand store for 5-round single-player game lifecycle (incl. handleTimeout)
    └── types/
        └── game.ts                  # Core types, Medal thresholds (getMedal, MEDAL_LABELS)
```

---

## 4. Detailed Module Reference

### 4.1 Types & Medals (`src/types/game.ts`)

- **`Coordinates`**: `{ lat: number; lng: number }`
- **`GameLocation`**: `{ id: string; lat: number; lng: number; heading: number; countryCode: string; country: string; city?: string; mapillaryImageId?: string }`
- **`RoundState`**: `{ roundNumber: number; location: GameLocation; guess: Coordinates | null; distance: number | null; score: number | null; timeTaken: number | null }`
- **`GameSettings`**: `{ mode: 'classic'; movement: 'moving' | 'nm' | 'nmpz'; timeLimit: number | null; mapType: 'world' }`
- **`GameStatus`**: `'setup' | 'loading' | 'playing' | 'round_result' | 'final_result'`
- **`Medal` & `getMedal(totalScore)`**:
  - `>= 25000`: `'platinum'` (`💎`, `#e5e7eb`)
  - `>= 22500`: `'gold'` (`🥇`, `#f59e0b`)
  - `>= 15000`: `'silver'` (`🥈`, `#94a3b8`)
  - `< 15000`: `'bronze'` (`🥉`, `#cd7f32`)

### 4.2 Scoring Engine (`src/lib/scoring.ts`)

- **`EARTH_RADIUS_METERS`**: `6_371_008`
- **`haversineDistance(p1, p2)`**: Returns great-circle distance in **meters**.
- **`calculateScore(distanceMeters, mapScale = 14_916_862)`**:
  - Perfect threshold: `Math.max(25, mapScale / 100_000)` (~`149.17 m` for default world scale) -> `5000`.
  - Decay formula: `Math.round(5000 * Math.exp(-10 * (distanceMeters / mapScale)))`, clamped to `[0, 5000]`.
- **`formatDistance(meters)`** & **`formatTime(totalSeconds)`**.

### 4.3 Curated Locations (`src/lib/locations.ts`)

- **`CURATED_LOCATIONS`**: `120` locations (`loc_001`–`loc_120`) across Europe (35 + 11), North America (19 + 4), South America (12), Asia (23), Oceania (6), and Africa (10). None currently hardcode `mapillaryImageId`.
- **`getRandomLocations(count = 5)`**: Fisher-Yates shuffle returning `min(count, pool.length)` locations.

### 4.4 Shared Map Helpers & Mapillary Service (`src/lib/mapConfig.ts`, `src/lib/mapillary.ts`)

- **`mapConfig.ts`**:
  - `CARTO_DARK_TILE_URL`: `'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'`
  - `ESRI_SATELLITE_TILE_URL`: `'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'`
  - `createPinIcon(L, variant, label?)`: Produces centered Leaflet `DivIcon` markers (`#6cb928` for `'guess'`, `#e94560` for `'actual'`), optionally displaying round number badges.
- **`mapillary.ts`**:
  - `findNearbyImage(lat, lng, token, radiusMeters = 500)`: Queries `GET https://graph.mapillary.com/images`.
  - `getMapillaryToken()`: Reads `process.env.NEXT_PUBLIC_MAPILLARY_TOKEN || null` on the client.

### 4.5 State Store (`src/store/gameStore.ts`)

- `useGameStore` actions:
  - `startGame(settings)`: Picks 5 random locations, assigns `crypto.randomUUID()`, sets `currentRound: 1`, `totalScore: 0`, `status: 'playing'`, `startTime: Date.now()`.
  - `setGuess(coords)`: Updates `guess` for `currentRound`.
  - `submitGuess()`: Computes `haversineDistance`, `calculateScore`, `timeTaken`; updates `totalScore`; sets `status: 'round_result'` (requires `round.guess`).
  - `handleTimeout()`: Triggered on timer expiration when `status === 'playing'`. Scores any already-placed pin via `submitGuess()`, or finalizes the round with `{ distance: null, score: 0, timeTaken }` and sets `status: 'round_result'`.
  - `nextRound()`: Advances `currentRound` (or transitions to `'final_result'` after round 5).
  - `resetGame()` / `setStatus(status)`.

### 4.6 Pages & Components

- **`src/app/page.tsx`**: Landing page with Play/Setup toggle, movement selector (`moving`, `nm`, `nmpz`), time limit selector (`null`, `30`, `60`, `120`, `300`), `useLayoutEffect` cleanup resetting `showSetup` on `<Activity>` hide, and `router.push('/game')`.
- **`src/app/game/page.tsx`**: Active game orchestrator. Guards against direct navigation/refresh when `rounds.length === 0 || status === 'setup'` (redirects to `/`). Dynamically imports `GuessMap` with `{ ssr: false }`. Keys `PanoramaViewer` and `GuessMap` by `${gameId}-${roundNumber}` so state resets cleanly between rounds and new games. Renders `playing`, `round_result`, and `final_result` states.
- **`src/components/game/PanoramaViewer.tsx`**:
  - Imports `mapillary-js/dist/mapillary.css` and uses typed `Viewer` / `LeafletTypes.Map` refs.
  - Derives loading state from `resolved?.key !== roundKey` (avoiding synchronous `setState` in `useEffect`).
  - Enforces movement restrictions on Mapillary (`direction`/`sequence`/`spatial` only for `moving`; `zoom`/`bearing`/`pointer` disabled for `nmpz`; `keyboard` tuned per mode) with a 12s load timeout fallback to ESRI satellite view.
  - Satellite fallback positioned badge at `top-16 left-4` to stay clear of `GameHUD`, compass rotated by `heading`.
- **`src/components/game/GuessMap.tsx`**:
  - Uses `CARTO_DARK_TILE_URL` and `createPinIcon(L, 'guess')`.
  - Calls `map.invalidateSize()` via `MapSizeInvalidator` on expand/collapse transitions.
  - Only registers map clicks when `expanded && !disabled` so clicking the collapsed preview expands the map without dropping an unintended pin.
- **`src/components/game/GameHUD.tsx`**:
  - Uses Next `<Link href="/">` for navigation.
  - Tracks clock via `now` updated on a 250ms interval while `status === 'playing'`, clamping `elapsed >= 0` so round transitions never read stale elapsed time from the prior round.
  - Calls `handleTimeout()` when `now - startTime >= timeLimit * 1000`.
- **`src/components/game/ResultMap.tsx`**:
  - Shared Leaflet result map used by both `RoundResult` (single round) and `FinalResult` (all 5 rounds), plotting guess pins, actual pins, dashed connecting polylines, tooltips, legend, and auto-fitting `LatLngBounds`.
- **`src/components/game/RoundResult.tsx`**:
  - Dynamically loads `ResultMap` (`ssr: false`), shows location reveal, timeout notice if no guess was placed, score bar (`0–5,000`), `Distance`, `Time Taken`, `Accuracy %`, and `Next Round →` / `View Final Results →`.
- **`src/components/game/FinalResult.tsx`**:
  - Dynamically loads `ResultMap` (`ssr: false`), displays earned medal (`getMedal` / `MEDAL_LABELS`), total score out of `25,000`, settings summary, 5-round breakdown list, `Play Again`, and `Back to Home`.

---

## 5. Fixes Applied & Verification Results

### 5.1 Issues Resolved from Initial Analysis

- Created missing `/game` route (`src/app/game/page.tsx`) with reload/direct-visit redirect guard.
- Created `ResultMap.tsx`, `RoundResult.tsx`, and `FinalResult.tsx` for post-round and end-of-game views.
- Fixed timer expiration deadlock when no pin is placed by adding `handleTimeout()` in `gameStore.ts` and wiring it in `GameHUD.tsx`, plus fixed stale `elapsed` across round transitions.
- Fixed all 5 prior ESLint errors (`GameHUD.tsx` `<Link href="/">`, `PanoramaViewer.tsx` typed refs/variables and derived loading key instead of sync `setState` in `useEffect`).
- Fixed `GuessMap.tsx` pin icon offset (removed extra `translate(-50%, -50%)`), added `MapSizeInvalidator`, and prevented click-through while collapsed.
- Updated `PanoramaViewer.tsx` to import `mapillary-js/dist/mapillary.css`, enforce `pointer`/`keyboard`/`direction` per movement mode, add a 12s Mapillary load timeout fallback, and avoid HUD overlap on the satellite badge.

### 5.2 Latest Verification Output

- `npx next --version`: **Next.js v16.4.6**
- `npx next typegen`: **Passed**
- `npx tsc --noEmit`: **Passed** (0 errors)
- `npm run lint`: **Passed** (0 errors, 0 warnings)
- `npm run build` (run outside sandbox because `next/font/google` fetches `Geist` and `Geist Mono` from `fonts.googleapis.com`): **Passed** (exit code 0, no security warnings)
  - Routes prerendered as static content: `/`, `/_not-found`, `/game`
- **Next.js Security Upgrade Applied (`16.4.0` → `16.4.6`):**
  - Upgraded `next` and `eslint-config-next` to `16.4.6` directly in the main checkout and added `experimental: { agentUpgrade: "security" }` to `next.config.ts`.
- **Repository Flattened into Outer `Geo_Guess` Repo:**
  - Removed nested `geo-guess/.git` and the `geo-guess` submodule/gitlink entry (`git rm --cached geo-guess`), moved all project files to `/home/cyris/Geo_Guess/`, and removed the empty `geo-guess/` subdirectory so `git add .` / `git commit` and Vercel deployment work directly from the outer repo root.
- **Ready to commit and deploy to Vercel:** Add `NEXT_PUBLIC_MAPILLARY_TOKEN` in Vercel Environment Variables for street-level Mapillary imagery, or deploy as-is for ESRI Satellite View mode.

### 5.3 Potential Next Enhancements / Open Items

- Browser end-to-end verification in `npm run dev` (testing full 5-round flow, timed expiry with/without pin, `moving`/`nm`/`nmpz` modes, and optional `NEXT_PUBLIC_MAPILLARY_TOKEN` street view).
- Optional future features: local high-score persistence (`localStorage`), continent/region filters on `CURATED_LOCATIONS`, keyboard shortcuts (`Space` to submit guess), or custom `mapillaryImageId` pre-seeding.
