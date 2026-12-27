import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSavedPlaces } from '../hooks/useSavedPlaces';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const { wishlistIds, visitedIds } = useSavedPlaces();
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

  const menuOpen = openPath === pathname;
  const totalSaved = wishlistIds.length + visitedIds.length;

  // Close mobile menu on Escape, outside click, and when viewport widens to desktop layout
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenPath(null);
      }
    }

    const wideMedia = window.matchMedia ? window.matchMedia('(min-width: 768px)') : null;
    function handleWideChange(event) {
      if (event.matches) {
        setOpenPath(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    if (wideMedia) {
      wideMedia.addEventListener('change', handleWideChange);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      if (wideMedia) {
        wideMedia.removeEventListener('change', handleWideChange);
      }
    };
  }, [menuOpen]);

  const navLinkClass = ({ isActive }) =>
    isActive ? 'nav-link nav-link-active' : 'nav-link';

  return (
    <header ref={headerRef} className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Desh Dekhi Home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <span className="brand-name">Desh Dekhi</span>
            <span className="brand-bn" lang="bn">দেশ দেখি</span>
          </span>
        </Link>

        <div className="header-actions">
          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
            <span>Menu</span>
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={navLinkClass} onClick={() => setOpenPath(null)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/places" className={navLinkClass} onClick={() => setOpenPath(null)}>
                Places
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-places"
                className={navLinkClass}
                aria-label={`My Places (${wishlistIds.length} wishlisted, ${visitedIds.length} visited)`}
                onClick={() => setOpenPath(null)}
              >
                My Places ({totalSaved})
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass} onClick={() => setOpenPath(null)}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
