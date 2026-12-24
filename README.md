# Desh Dekhi (দেশ দেখি)

![CI](https://github.com/rahat4528/desh-dekhi/actions/workflows/ci.yml/badge.svg)

Find where to go in Bangladesh, and when — a season-wise travel guide to 24 destinations across all 8 divisions.

> **Live Demo:** _Add your deployed Vercel URL here after deployment_

> **Travel Note:** Best season information is general travel guidance; check local conditions before travelling.

---

## Screenshots

| Home (Desktop) | All Places |
| :---: | :---: |
| ![Home page](docs/screenshots/home.png) | ![All Places page](docs/screenshots/places.png) |

| Place Details | Mobile (360px) |
| :---: | :---: |
| ![Place Details page](docs/screenshots/details.png) | ![Mobile view](docs/screenshots/mobile.png) |

---

## Key Features

- **Season-wise discovery:** Preview good destinations for any month on Home, see `"Good now"` badges across cards, and check a 12-month strip on every detail page.
- **Bilingual smart search:** Live search across English names, Bangla names (with Unicode `.normalize('NFC')`), districts, divisions, division aliases (`Chittagong`/`Barisal`), and place keywords (`Panam`, `Shat Gombuj`, `Coxsbazar`, etc.), forgiving of spaces, hyphens, dots, and straight/curly apostrophes.
- **Combined URL-synced filters:** Filter by division, category, month, and sort order (`featured`, `az`, `season`) together with shareable URLs (`/places?q=&division=&category=&month=&sort=`).
- **Surprise me & related picks:** Open a random in-season place with one click, and view 3 related places on every detail page with clear reasons (`Same division` / `Same category`).
- **Wishlist & Visited tracker:** Save places directly from cards or detail pages, persisted locally in `localStorage` (`jk_wishlist`, `jk_visited`) and synced across open tabs.
- **Light & dark mode:** Follows OS `prefers-color-scheme` by default and remembers your choice (`jk_theme`) without a white flash on reload.
- **Accessible & resilient:** Includes an `ErrorBoundary`, skip-to-content link, focus management on route transitions, keyboard-friendly controls, and custom 404 handling.

---

## Technologies Used

- **Frontend:** React 19, Vite 6, JavaScript (ES6+)
- **Routing:** React Router DOM 7
- **Styling:** Plain CSS3 with custom properties (`light` / `dark` color tokens)
- **Testing & Quality:** Vitest 5, React Testing Library, jsdom, ESLint 10
- **CI & Hosting:** GitHub Actions (`.github/workflows/ci.yml`), Vercel (`vercel.json` rewrites + security headers)

---

## How to Run, Lint, Test, and Build

**Prerequisite:** Node.js `>= 20.19.0` (`.nvmrc` targets Node `24`).

```bash
# 1. Install exact lockfile dependencies
npm ci

# 2. Start the development server
npm run dev

# 3. Run ESLint
npm run lint

# 4. Run unit and component tests
npm test

# 5. Create a production build
npm run build
```

---

## Project Structure

```text
.github/workflows/ci.yml  CI pipeline (npm ci, lint, test, build)
docs/screenshots/         Captured app screenshots
public/
  favicon.svg             SVG app icon
  og-preview.png          1200x630 Open Graph preview image
  images/                 Optional local destination photos
src/
  components/             Navbar, Footer, Hero, SearchBar, filters, SortSelect, PlaceCard, PlaceGrid,
                          PlaceImage, DivisionCard, MonthStrip, SaveButtons, ShareButton, SurpriseButton,
                          ThemeToggle, EmptyState, ScrollToTop, ErrorBoundary
  pages/                  Home, Places, PlaceDetails, MyPlaces, About, NotFound
  context/                SavedPlacesContext.jsx (wishlist & visited state synced to localStorage)
  hooks/                  useSavedPlaces.js, useTheme.js, useDocumentTitle.js
  utils/                  filterPlaces.js, season.js, related.js
  tests/                  placesData.test.js, filterPlaces.test.js, components.test.jsx, setup.js
  data/                   places.js (24 places, DIVISIONS with aliases, CATEGORIES, CATEGORY_COLORS)
  App.jsx                 Route definitions and shared layout shell
  main.jsx                React root entry point
  index.css               Design tokens, layout, components, and accessibility styles
```

---

## How Filtering Works

All filter state (`q`, `division`, `category`, `month`, and `sort`) lives in the URL query string via `useSearchParams()`. On every render, `Places.jsx` parses and validates the query parameters case-insensitively with `parsePlaceFilters()` (falling back to safe defaults on invalid values), then computes the matching list during render using `filterPlaces()`—combining search, division, category, and month with AND logic without duplicating derived arrays into `useEffect`.

---

## Image Credits

By default, destination cards and detail headers use category-colored banners with zero external image requests. If you add local photos inside `public/images/` and populate `image` and `imageCredit` in `src/data/places.js`, list photo attributions here:

- _Add photo credits here when you add local images (photos are not covered by the MIT code license)._

---

## Future Ideas

- Full offline support with a Progressive Web App (PWA) service worker.
- Complete Bangla UI translation toggle alongside the English interface.
- Interactive division/destination map integration using an open map layer.

---

## What I Learned _(Draft — rewrite in your own words)_

- Keeping URL query parameters as the single source of truth makes search and filter links shareable, while letting the DOM input manage live cursor/IME state prevents cursor jumping when typing in the middle of a word.
- Computing filtered and sorted results directly during render eliminates state synchronization bugs and unnecessary effects.
- Supporting Bangla search alongside English aliases (`Chittagong`/`Barisal`) and straight/curly apostrophes (`'`/`’`) requires careful Unicode NFC normalization and consistent stripping without building dynamic `RegExp`s from user input.
- Guarding `localStorage` reads with `try/catch`, type checks, and valid-ID filtering keeps the app stable even when storage is corrupted or blocked.
