import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * On forward navigation (PUSH/REPLACE) to a new pathname, scrolls to top and moves focus
 * to #main-content. On browser Back/Forward (POP) or query-only filter changes, preserves
 * the user's scroll position and focus.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (navigationType === 'POP') {
      return;
    }

    window.scrollTo(0, 0);
    const main = document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: true });
    }
  }, [pathname, navigationType]);

  return null;
}
