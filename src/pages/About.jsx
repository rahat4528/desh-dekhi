import { Link } from 'react-router-dom';
import { CATEGORIES, DIVISIONS, PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle('About');

  return (
    <main id="main-content" className="container page-content about-page" tabIndex={-1}>
      <header className="page-header">
        <h1>About Desh Dekhi <span lang="bn">(দেশ দেখি)</span></h1>
        <p className="page-lead">
          Find where to go in Bangladesh, and when — a season-wise travel guide built by Mahamudol
          Hasan Rahat.
        </p>
      </header>

      <div className="about-grid">
        <section className="about-card">
          <h2>What the project is</h2>
          <p>
            Bangladesh&apos;s landscapes change dramatically between monsoon and winter—a swamp forest
            like Ratargul or a floating canal market in Jhalokathi shines during the rainy months,
            while coastal islands, historic forts, and mangrove rivers are best explored in cooler,
            drier winter weather.
          </p>
          <p>
            Desh Dekhi organizes {PLACES.length} destinations across all {DIVISIONS.length}{' '}
            divisions and {CATEGORIES.length} categories so travelers can see both <em>where</em> to
            go and <em>when</em> to visit.
          </p>
          <p className="about-disclaimer">
            Best season information is general travel guidance; check local conditions before
            travelling.
          </p>
        </section>

        <section className="about-card">
          <h2>Key features</h2>
          <ul className="about-list">
            <li>Tokenized bilingual English and Bangla search with Unicode NFC normalization.</li>
            <li>Combined filtering by division, category, travel month, and sort order.</li>
            <li>URL query parameters as the single source of truth for shareable filter links.</li>
            <li>12-month season strip, travel notes, and seasonal recommendations on detail pages.</li>
            <li>Wishlist and visited tracker persisted locally in the browser.</li>
            <li>System-aware light and dark mode with accessible keyboard navigation.</li>
          </ul>
        </section>

        <section className="about-card">
          <h2>Technologies used</h2>
          <ul className="about-list">
            <li>React 19 and Vite for a fast single-page application.</li>
            <li>React Router DOM for client-side routing and URL-synced filters.</li>
            <li>Plain CSS3 with custom properties (`light-dark()`) for responsive theming.</li>
            <li>React Context + localStorage for saving wishlist and visited destinations.</li>
            <li>Vitest and React Testing Library for unit and component verification.</li>
          </ul>
        </section>

        <section className="about-card">
          <h2>Author &amp; What I learned</h2>
          <p>
            Built as an undergraduate CSE portfolio project by{' '}
            <strong>Mahamudol Hasan Rahat</strong>. Working on Desh Dekhi taught me how to keep UI
            state clean by deriving filtered results during render from URL search parameters, preserve
            cursor and Bangla IME state in live search inputs, and harden localStorage reads against
            corrupted or blocked browser storage.
          </p>
          <div className="about-cta">
            <Link to="/places" className="btn btn-primary">
              Browse destinations
            </Link>
            <a
              href="https://github.com/rahat4528/desh-dekhi"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              View on GitHub
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
