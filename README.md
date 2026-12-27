# Desh Dekhi (দেশ দেখি)

Find where to go in Bangladesh, and when — a season-wise travel guide to 24 destinations across all 8 divisions.

> **Live Demo:** https://desh-dekhi.vercel.app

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

- **Season-wise discovery:** Preview recommended destinations for any month on Home (including indoor museums year-round), see `"Good now"` badges across cards, and inspect a 12-month strip on every detail page.
- **Tokenized bilingual search:** Live search across English names, Bangla names (with Unicode `.normalize('NFC')`), districts, divisions, division aliases (`Chittagong`/`Barisal`), category, season, and place/sub-place keywords (`Panam`, `Shat Gombuj`, `Coxsbazar`, `Bhimruli`, `Pirojpur`, `Khagrachhari`, `Satkhira`, etc.), forgiving of spaces, hyphens, dots, and straight/curly apostrophes.
- **Combined URL-synced filters:** Filter by division, category, month, and sort order (`featured`, `az`, `season`) together with shareable URLs (`/places?q=&division=&category=&month=&sort=`).
- **Surprise me & related picks:** Open a random in-season place with one click, and view 3 season-aware related places on every detail page with clear reasons (`Same division` / `Same category`).
- **Wishlist & Visited tracker:** Save places directly from cards or detail pages, persisted locally in `localStorage` (`dd_wishlist`, `dd_visited`, with automatic one-time migration from `jk_*`) and synced across open tabs. Marking a place as visited automatically moves it out of the wishlist.
- **Light & dark mode:** Follows OS `prefers-color-scheme` by default and remembers your choice (`dd_theme`) without a white flash on reload.
- **Accessible & resilient:** Includes an `ErrorBoundary`, skip-to-content link, forward-navigation focus management, keyboard-accessible tabs and menus, and custom 404 handling.

---

## Technologies Used

- **Frontend:** React 19, Vite 6, JavaScript (ES6+)
- **Routing:** React Router DOM 7
- **Styling:** Plain CSS3 with `light-dark()` custom properties
- **Testing & Quality:** Vitest 5, React Testing Library, jsdom, ESLint 10
- **Hosting:** Vercel (`vercel.json` rewrites + security headers)

---

## How to Run, Lint, Test, and Build

**Prerequisite:** Node.js `^22.22.2`, `^24.15.0`, or `>=26.0.0` (required by Vitest 5 / jsdom 31; `.nvmrc` pins `24.19.0`).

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
docs/screenshots/         Captured desktop and mobile screenshots
public/
  favicon.svg             SVG app icon
  og-preview.png          1200x630 Open Graph preview card
  robots.txt              Crawler rules
  images/                 Optional local destination photos
src/
  components/             Navbar, Footer, Hero, SearchBar, FilterChipGroup, DivisionFilter,
                          CategoryFilter, MonthSelect, SortSelect, PlaceCard, PlaceGrid, PlaceImage,
                          DivisionCard, MonthStrip, SaveButtons, ShareButton, SurpriseButton,
                          ThemeToggle, EmptyState, ScrollToTop, ErrorBoundary
  pages/                  Home, Places, PlaceDetails, MyPlaces, About, NotFound
  context/                SavedPlacesContext.jsx (wishlist & visited state synced to localStorage)
  hooks/                  useSavedPlaces.js, useTheme.js, useDocumentTitle.js
  utils/                  filterPlaces.js, season.js, related.js
  tests/                  placesData.test.js, filterPlaces.test.js, components.test.jsx, setup.js
  data/                   places.js (24 places, DIVISIONS with aliases, CATEGORIES, CATEGORY_COLORS)
  App.jsx                 Route definitions with React.lazy code splitting
  main.jsx                React root entry point
  index.css               Design tokens, layout, components, and accessibility styles
FACTS.md                  Source verification log for destination facts
```

---

## How Filtering Works

All filter state (`q`, `division`, `category`, `month`, and `sort`) lives in the URL query string via `useSearchParams()`. On every render, `Places.jsx` parses and validates the query parameters case-insensitively with `parsePlaceFilters()` (supporting division aliases and Bangla division names, and falling back to safe defaults on invalid values), then computes the matching list during render using `filterPlaces()`—matching every query token across fields without duplicating derived arrays into `useEffect`.

---

## Images & Licensing

Destination cards currently use category-colored banners by default with no external image URLs. If local photographs are added under `public/images/`, their attributions belong in `imageCredit` in `src/data/places.js` and in this README; those photographs retain their respective creators' licenses and are not covered by the MIT code license in `LICENSE`.

---

## Future Ideas

- Full offline support with a Progressive Web App (PWA) service worker.
- Complete Bangla UI translation toggle alongside the English interface.
- Interactive division/destination map integration using an open map layer.

---

## What I Learned

- Keeping URL query parameters as the single source of truth makes search and filter links shareable, while letting the DOM input manage live cursor and Bangla IME state prevents cursor jumping when typing mid-word.
- Tokenized word-prefix matching across fields solves real user queries like `"cox bazar"` and `"dhaka fort"` without false substring hits such as `"sea"` matching `"Research"`.
- Skipping scroll resets on browser `POP` navigation preserves list position when stepping back from a detail page.
- Guarding `localStorage` reads with `try/catch`, type checks, valid-ID filtering, and legacy key migration keeps saved lists safe across updates and restricted browsers.

---

## Author

**Mahamudol Hasan Rahat** — [GitHub Repository](https://github.com/rahat4528/desh-dekhi) · [Live Site](https://desh-dekhi.vercel.app)
