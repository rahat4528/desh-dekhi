# Execution Progress — Desh Dekhi / Jabo Kothay?

## Phase 0 Audit Against Master Execution Prompt

| Area | Status | Notes |
| :--- | :--- | :--- |
| Tooling (`engines`, `.nvmrc`, `lint`, RTL, `jsdom`, CI) | MISSING | Vite/React/Vitest present; missing ESLint script, RTL, jsdom, `.nvmrc`, `engines`, `.github/workflows/ci.yml` |
| `src/data/places.js` (24 places, descriptions, highlights, notes) | PARTIAL | Core 24 places & counts match; missing `keywords` on places, `aliases` on `DIVISIONS`, and range text for `bestMonths` |
| `F1` Search normalization (aliases, keywords, spaces/hyphens/dots/apostrophes) | PARTIAL | Basic NFC + lowercase works; missing punctuation stripping, `keywords`, division `aliases`, and Bangla division lookup |
| `F2` Combined AND filters | DONE | Works across `q`, `division`, `category`, `month` |
| `F3` URL single source of truth (`month=now`, case-insensitive, replace on typing only) | PARTIAL | Currently uses `month=this`, case-sensitive params, and `replace: true` on all filters |
| `F4` Sorting (`featured` + A-Z, `az`, `season` + A-Z) | PARTIAL | `featured` sort lacks secondary A-Z tiebreaker |
| `F5` Result count grammar | DONE | `"Showing 1 place"` / `"Showing N places"` |
| `F6` "Good now" badge & pure season helpers | DONE | Pure functions take `month` parameter |
| `F7` Wishlist & visited (`jk_wishlist`, `jk_visited`, Context, cards + details) | PARTIAL | Details toggle & corrupt-storage guard work; missing save buttons on `PlaceCard` |
| `F8` Surprise me | DONE | Opens random in-season place |
| `F9` Share button (`navigator.share`, clipboard, text fallback, no `alert()`) | DONE | Needs extraction to `ShareButton.jsx` and automated test |
| `F10` Dark mode (`jk_theme`, no FOUC, dark button text `#101613`) | PARTIAL | Uses `dd_theme` instead of `jk_theme`; dark primary text is `#0C1814` instead of `#101613` |
| `F11` Invalid place id -> 404 | DONE | Renders `NotFound` |
| `F12` SPA refresh & `vercel.json` headers | PARTIAL | `vercel.json` rewrite exists; missing security headers |
| `F13` ScrollToTop on pathname change only | DONE | Implemented in `ScrollToTop.jsx` |
| `F14` Unique document title per page | DONE | Implemented via `useDocumentTitle` |
| `F15` Mobile menu close (link, Escape, wide resize) | PARTIAL | Closes on link/Escape; missing close when viewport becomes wide |
| `F16` ErrorBoundary | MISSING | Not implemented yet |
| `4.1` Home month preview select + `"See all"` + empty message | PARTIAL | Shows current month only; no month dropdown or exact empty message |
| `4.2` Places clear button keeps sort | PARTIAL | Currently resets `sort` too |
| `4.3` PlaceDetails related places (featured pref + reason label) | PARTIAL | Doesn't prefer featured for 3rd pick or label why each is shown |
| `8` Accessibility (focus move on page change, contrast) | PARTIAL | Missing focus move to `#main-content` on pathname change; low contrast on `.month-box.is-good.is-current` |
| `9` Project structure (`SortSelect`, `DivisionCard`, `SaveButtons`, `ShareButton`, `SurpriseButton`, `ThemeToggle`, `ErrorBoundary`, `related.js`, `src/tests/`) | PARTIAL | Several components bundled inline in pages; tests in `src/utils/` instead of `src/tests/` |
| `13` Automated tests (data, search, related, RTL components) | PARTIAL | 11 Vitest tests exist; missing category/month/keyword/alias/RTL component tests |
| `16-18` OG image (`1200x630`), screenshots, `LICENSE`, `FACTS.md`, `CI` | MISSING | Missing OG PNG, screenshots, `LICENSE`, `FACTS.md`, `.github/workflows/ci.yml` |

---

## Phase Checklist

- [x] **Phase 0:** Inspect folder, audit against Master Execution Prompt, write `PROGRESS.md`
- [x] **Phase 1:** Setup: `engines`, `.nvmrc`, ESLint (`lint` script), RTL + `jsdom`, `ErrorBoundary`, `vercel.json` headers, `.github/workflows/ci.yml`, `public/images/`
- [x] **Phase 2:** Data and data tests (`keywords`, `aliases`, `bestMonths`, `FACTS.md`)
- [x] **Phase 3:** Core pages, search (`F1`–`F5`), URL state (`now`, case-insensitive, keep sort on clear), details (`related.js` with reason labels), 404
- [x] **Phase 4:** Season preview on Home, `SaveButtons` on cards & details, `ShareButton`, `SurpriseButton`, `DivisionCard`, `SortSelect`, `ThemeToggle` (`jk_theme`)
- [x] **Phase 5:** Design polish, responsive fixes, mobile menu wide-resize close
- [x] **Phase 6:** Accessibility (focus management on pathname change, contrast fixes, `lang="bn"`, touch targets >= 44px)
- [x] **Phase 7:** Complete automated tests (`src/tests/` data, logic, and React Testing Library component tests)
- [x] **Phase 8:** Bug hunt (all Section 11 traps + stress testing)
- [x] **Phase 9:** Browser QA (`npm run build` + `npm run preview`, routes, widths, keyboard, zero console errors)
- [x] **Phase 10:** Performance, Lighthouse, `npm audit`, security headers, `1200x630` OG PNG preview
- [x] **Phase 11:** Documentation (`README.md`, `LICENSE`, `FACTS.md`, `INTERVIEW_NOTES.md`, real screenshots)
- [x] **Phase 12:** Clean install verification (`delete node_modules and dist` -> `npm ci`, `npm run lint`, `npm test`, `npm run build`)

---

## Bugs Fixed Log (Phase 1–12)

1. **ESLint `react-hooks/set-state-in-effect` & `react-hooks/refs` errors (`Navbar.jsx`, `PlaceImage.jsx`, `PlaceDetails.jsx`):**
   - *Cause:* Synchronous `setState` inside `useEffect` on route/prop changes.
   - *Fix:* Derived state directly from `pathname`, `failedSrc`, and `place.id` without effects.
2. **Bangla division search & curly apostrophes returning 0 places (`src/utils/filterPlaces.js`, `src/data/places.js`):**
   - *Cause:* `filterPlaces` only checked English `place.division` and did not strip spaces/hyphens/dots/curly apostrophes or include division aliases & keywords.
   - *Fix:* Added `keywords` on places, `aliases` on `DIVISIONS`, Bangla division lookup, and punctuation-stripping NFC `normalizeText()`.
3. **Middle-of-word cursor jumping when typing in search (`src/components/SearchBar.jsx`, `src/pages/Places.jsx`):**
   - *Cause:* Binding `<input value>` to URL `searchParams` overwrote cursor selection during intermediate React Router renders.
   - *Fix:* Let `<input>` stay DOM-owned via `defaultValue` + `pendingValuesRef` so external URL updates sync without disrupting live typing or Bangla IME.
4. **Vitest 3 `npm audit` vulnerabilities & RTL peer conflict (`package.json`, `package-lock.json`):**
   - *Cause:* `vitest@3.2.7` depended on older `@vitest/mocker` and `tinypool` with 3 advisories.
   - *Fix:* Upgraded `vitest` to `5.1.2`, resolving both `@testing-library/jest-dom@8` peer dependency and bringing `npm audit` to `0 vulnerabilities`.
5. **Nested save buttons / duplicate card title for screen readers (`PlaceCard.jsx`, `PlaceImage.jsx`):**
   - *Cause:* Keeping save buttons separate from `<Link>` prevented nested interactive controls; marking `.place-color-header-title` `aria-hidden="true"` avoided duplicate announcements.
6. **Low contrast on current-month border inside in-season `MonthStrip` (`MonthStrip.jsx`, `src/index.css`):**
   - *Cause:* Red inset `box-shadow` directly against dark green fill had ~1.16:1 contrast in light mode.
   - *Fix:* Replaced with outer `outline` + `outline-offset: 2px` and an explicit `"Now"` badge.
7. **Sequential heading hierarchy on `Places` & `MyPlaces` (`PlaceGrid.jsx`, `PlaceCard.jsx`):**
   - *Cause:* Cards rendered `<h3>` directly under `<h1>` when no section `<h2>` was present.
   - *Fix:* Added `headingLevel` prop (`"h2"` on `Places` & `MyPlaces`, `"h3"` under `<h2>` sections on `Home` & `PlaceDetails`).
