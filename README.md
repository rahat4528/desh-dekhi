# Desh Dekhi (দেশ দেখি)

A season-wise travel guide to Bangladesh — explore 24 destinations across all 8 divisions, see which places are in season right now, and keep a personal wishlist and visited list.

> **Live Demo:** _Add your deployed Vercel URL here after deployment_

> **Travel Note:** Best season information is general travel guidance; check local conditions before travelling.

---

## Screenshots

_Add screenshots after taking them from your running app:_

- **Home:** `docs/screenshots/home.png` (placeholder)
- **All Places:** `docs/screenshots/places.png` (placeholder)
- **Place Details:** `docs/screenshots/details.png` (placeholder)
- **Mobile View (360px):** `docs/screenshots/mobile.png` (placeholder)

---

## Key Features

- **Season-first discovery:** Highlights destinations that are currently in season for the active month, plus a 12-month visual strip on every detail page.
- **Bilingual search:** Live search across English names, Bangla names (with Unicode `.normalize('NFC')`), districts, and divisions.
- **Combined URL-synced filters:** Filter by division, category, month, and sort order simultaneously, with shareable URLs (`/places?q=&division=&category=&month=&sort=`).
- **Surprise me:** Opens a random in-season destination with one click.
- **My Places tracker:** Save places to a **Wishlist** or mark them as **Visited** with a division progress bar, stored locally in `localStorage`.
- **Light & dark mode:** Follows the system color scheme by default and remembers manual theme choices.
- **Accessible & responsive:** Skip-to-content link, keyboard-friendly navigation and tabs, `aria-live` result counts, and 1/2/3-column responsive layouts.

---

## Technologies Used

- **Frontend:** React 19, Vite 6, JavaScript (ES6+)
- **Routing:** React Router DOM 7
- **Styling:** Plain CSS3 with custom properties (`light` / `dark` color tokens)
- **Testing:** Vitest 3
- **Hosting:** Vercel (with SPA rewrite rules in `vercel.json`)

---

## How to Run and Test

**Prerequisite:** Node.js 20.19+ or 22+ (tested on Node.js 24).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run unit tests
npm test

# 4. Create a production build
npm run build
```

---

## Project Structure

```text
src/
  components/   Navbar, Footer, Hero, SearchBar, filters, PlaceCard, PlaceGrid, MonthStrip, etc.
  pages/        Home, Places, PlaceDetails, MyPlaces, About, NotFound
  context/      SavedPlacesContext.jsx (wishlist & visited state synced to localStorage)
  hooks/        useSavedPlaces.js, useTheme.js, useDocumentTitle.js
  utils/        filterPlaces.js, season.js, filterPlaces.test.js
  data/         places.js (24 destinations, DIVISIONS, CATEGORIES, CATEGORY_COLORS)
  App.jsx       Route definitions and shared layout shell
  main.jsx      React root entry point
  index.css     Design tokens, layout, components, and accessibility styles
```

---

## How Filtering Works

All filter state (`q`, `division`, `category`, `month`, and `sort`) lives in the URL query string via `useSearchParams()`. On every render, `Places.jsx` parses and validates the query parameters with `parsePlaceFilters()` (falling back to safe defaults if anything is invalid), then computes the matching list during render using `filterPlaces()`—combining search, division, category, and month with AND logic without duplicating filtered arrays in component state.

---

## Image Credits

By default, destination cards and headers use category-colored banners with zero external image requests. If you add local photos inside `public/images/` and set `image` and `imageCredit` in `src/data/places.js`, list your photo attributions here:

- _Add photo credits here when you add local images._

---

## What I Learned _(Draft — rewrite in your own words)_

- Keeping URL query parameters as the single source of truth makes search and filter links shareable and prevents state synchronization bugs.
- Calculating filtered results directly during render is simpler and cleaner than copying derived lists into `useEffect`.
- Handling Bangla search requires `.normalize('NFC')` so Unicode vowel signs match consistently across devices.
- Guarding `localStorage` reads with `try/catch` and schema checks protects the app from corrupted browser storage.
