# Mike & Holly — World Travel Map

An interactive, cloud-synced world map web app for tracking countries visited by **Mike**, **Holly**, or **Both**, backed by Firebase Authentication, Cloud Firestore, and Firebase Hosting.

## Features

- **Interactive Vector World Map**: Smooth pan/zoom Natural Earth projection (`d3-geo` + `world-atlas` 50m TopoJSON) with hover tooltips, microstate pins, and zero external map-tile API keys.
- **Two Editing Modes**:
  - **Inspect / Edit**: Click any country to toggle Mike/Holly, add year(s) visited, and save travel notes.
  - **Quick-Paint**: Pick a brush (`Both`, `Mike`, `Holly`, or `Clear`) and click countries rapidly on the map.
- **Searchable Country Sidebar**: Instant search, status & continent filters, map focus pins, and one-click `M` / `H` toggles for small islands and microstates.
- **Travel Stats**: Total unique countries, `% of world`, Together / Mike / Holly totals, and expandable per-continent stacked progress bars.
- **CSV & JSON Export / Import**: RFC-4180 CSV export (visited only or all countries), JSON backup (including custom colors), and forgiving CSV/JSON import with Merge or Replace mode.
- **Customizable Colors & Theme**: Pick custom colors for Mike, Holly, and Both (or choose curated palettes including a colorblind-safe option) synced across devices, plus Light / Dark / System theme.
- **Private Cloud Sync**: Google Sign-In restricted via `firestore.rules` exclusively to Mike and Holly, with real-time `onSnapshot` sync and offline persistence.

## Local Development

```bash
npm install
cp .env.example .env.local              # Fill in Firebase Web SDK config & VITE_ALLOWED_EMAILS
cp firestore.rules.example firestore.rules  # Add your allowlisted emails before deploying rules
npm run dev
```

For quick offline UI testing on localhost without signing in, visit `http://localhost:5173/?demo=1`.

## Testing & Build

```bash
npm test
npm run build
```

## Deploying to Firebase

```bash
npm run build
npx -y firebase-tools@latest deploy --project mike-holly-countries
```
