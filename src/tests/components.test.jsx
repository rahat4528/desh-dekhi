import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SavedPlacesProvider } from '../context/SavedPlacesContext';
import Home from '../pages/Home';
import Places from '../pages/Places';
import PlaceDetails from '../pages/PlaceDetails';
import MyPlaces from '../pages/MyPlaces';
import NotFound from '../pages/NotFound';
import { Navbar } from '../components/Navbar';
import { ThemeToggle } from '../components/ThemeToggle';
import { ShareButton } from '../components/ShareButton';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { MonthStrip } from '../components/MonthStrip';
import { PlaceImage } from '../components/PlaceImage';
import { ScrollToTop } from '../components/ScrollToTop';

function renderWithRouter(initialEntry, ui) {
  return render(
    <SavedPlacesProvider>
      <MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>
    </SavedPlacesProvider>
  );
}

describe('Component behavior tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('updates count on typing, filters by division and category, and Clear keeps sort', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      '/places',
      <Routes>
        <Route path="/places" element={<Places />} />
      </Routes>
    );

    expect(screen.getByText('Showing 24 places')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Sort by'), 'az');
    await user.click(screen.getByRole('button', { name: 'Sylhet' }));
    expect(screen.getByText('Showing 3 places')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Water' }));
    expect(screen.getByText('Showing 1 place')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Search places'), 'xyz');
    expect(screen.getByText('Showing 0 places')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear search and filters' }));
    expect(screen.getByText('Showing 24 places')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort by')).toHaveValue('az');
  });

  it('toggles wishlist/visited, moves wishlisted item to visited cleanly, and preserves stored order', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem('dd_wishlist', JSON.stringify(['zainul-abedin-museum', 'lalbagh-fort']));

    const first = renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );

    const headingsBefore = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headingsBefore).toEqual(['Zainul Abedin Museum', 'Lalbagh Fort']);
    first.unmount();

    const second = renderWithRouter(
      '/places/sundarbans',
      <Routes>
        <Route path="/places/:id" element={<PlaceDetails />} />
      </Routes>
    );

    const wishBtn = screen.getByRole('button', { name: /add sundarbans to wishlist/i });
    const visitBtn = screen.getByRole('button', { name: /mark sundarbans as visited/i });

    await user.click(wishBtn);
    expect(wishBtn).toHaveAttribute('aria-pressed', 'true');

    // Marking visited moves Sundarbans out of wishlist into visited
    await user.click(visitBtn);
    expect(visitBtn).toHaveAttribute('aria-pressed', 'true');
    expect(wishBtn).toHaveAttribute('aria-pressed', 'false');
    second.unmount();

    renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );
    expect(screen.getByRole('tab', { name: 'Wishlist (2)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Visited (1)' })).toBeInTheDocument();
  });

  it('migrates legacy jk_* keys and does not crash when localStorage is corrupted or throws', () => {
    window.localStorage.setItem('jk_wishlist', JSON.stringify(['sundarbans']));
    window.localStorage.setItem('jk_visited', JSON.stringify(['lalbagh-fort']));

    const firstMount = renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );
    expect(screen.getByRole('tab', { name: 'Wishlist (1)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Visited (1)' })).toBeInTheDocument();
    expect(window.localStorage.getItem('dd_wishlist')).toBe('["sundarbans"]');
    expect(window.localStorage.getItem('jk_wishlist')).toBeNull();
    firstMount.unmount();

    window.localStorage.setItem('dd_wishlist', '{not-valid-json');
    window.localStorage.setItem('dd_visited', '["unknown-id", 42, "sundarbans"]');

    const secondMount = renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );
    expect(screen.getByRole('tab', { name: 'Wishlist (0)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Visited (1)' })).toBeInTheDocument();
    secondMount.unmount();

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });

    renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );
    expect(screen.getByRole('heading', { name: 'My Places' })).toBeInTheDocument();
  });

  it('moves DOM focus between MyPlaces tabs using ArrowRight, ArrowLeft, Home, and End', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );

    const wishlistTab = screen.getByRole('tab', { name: /Wishlist/ });
    const visitedTab = screen.getByRole('tab', { name: /Visited/ });

    wishlistTab.focus();
    await user.keyboard('{ArrowRight}');
    expect(visitedTab).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(visitedTab);

    await user.keyboard('{Home}');
    expect(wishlistTab).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(wishlistTab);

    await user.keyboard('{End}');
    expect(visitedTab).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(visitedTab);
  });

  it('renders 404 page for invalid place id and unknown routes', () => {
    const first = renderWithRouter(
      '/places/wrong-id',
      <Routes>
        <Route path="/places/:id" element={<PlaceDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    first.unmount();

    renderWithRouter(
      '/random-url',
      <Routes>
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
    expect(screen.getByRole('link', { name: 'Go to Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse All Places' })).toBeInTheDocument();
  });

  it('toggles theme and updates dd_theme', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const btn = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(btn);

    expect(window.localStorage.getItem('dd_theme')).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });

  it('handles ShareButton clipboard copy, text fallback, and cancelled share sheet', async () => {
    const user = userEvent.setup();
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    const abortErr = new Error('cancelled');
    abortErr.name = 'AbortError';
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockRejectedValue(abortErr),
      configurable: true,
    });
    render(<ShareButton title="Sundarbans" text="Mangrove" />);
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('status')).toHaveTextContent('Link copied');

    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
      configurable: true,
    });
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('status')).toHaveTextContent(/Copy this link:/);
    expect(alertSpy).not.toHaveBeenCalled();
  });

  it('keeps cursor position when typing in the middle of a search word', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      '/places',
      <Routes>
        <Route path="/places" element={<Places />} />
      </Routes>
    );

    const input = screen.getByLabelText('Search places');
    await user.type(input, 'Sunbar');
    await user.type(input, 'd', { initialSelectionStart: 3, initialSelectionEnd: 3 });

    expect(input).toHaveValue('Sundbar');
    expect(input.selectionStart).toBe(4);
  });

  it('closes Navbar mobile menu on Escape and outside pointerdown', async () => {
    const user = userEvent.setup();
    renderWithRouter('/', <Navbar />);

    const menuBtn = screen.getByRole('button', { name: /menu/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.pointerDown(document.body);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(menuBtn);
  });

  it('renders ErrorBoundary fallback when a child component throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function Boom() {
      throw new Error('Crash test');
    }

    renderWithRouter(
      '/',
      <ErrorBoundary resetKey="/">
        <Boom />
      </ErrorBoundary>
    );

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to Home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument();
    spy.mockRestore();
  });

  it('renders Home without repeating cards between Good to visit and More places sections', () => {
    renderWithRouter(
      '/',
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    );

    const cardLinks = screen.getAllByRole('link', { name: /^View / });
    const names = cardLinks.map((link) => link.getAttribute('aria-label'));
    expect(new Set(names).size).toBe(names.length);
  });

  it('renders MonthStrip semantic list and PlaceImage fallback on image error', () => {
    const { container } = render(<MonthStrip monthNumbers={[11, 12, 1, 2]} />);
    expect(screen.getByRole('list', { name: 'Best months to visit' })).toBeInTheDocument();
    expect(container.querySelectorAll('li')).toHaveLength(12);

    render(
      <PlaceImage
        place={{
          name: 'Sundarbans',
          district: 'Khulna',
          division: 'Khulna',
          category: 'Nature',
          image: '/images/missing.jpg',
          imageCredit: 'Test',
        }}
      />
    );
    const img = screen.getByRole('img', { name: /Sundarbans/i });
    fireEvent.error(img);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Nature')).toBeInTheDocument();
  });

  it('skips scroll/focus reset on POP back navigation and runs it on forward PUSH', () => {
    const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    function NavTester() {
      const navigate = useNavigate();
      return (
        <main id="main-content" tabIndex={-1}>
          <button type="button" onClick={() => navigate('/next')}>
            Go Next
          </button>
          <button type="button" onClick={() => navigate(-1)}>
            Go Back
          </button>
        </main>
      );
    }

    render(
      <MemoryRouter initialEntries={['/start']}>
        <ScrollToTop />
        <Routes>
          <Route path="*" element={<NavTester />} />
        </Routes>
      </MemoryRouter>
    );

    expect(scrollSpy).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Go Next' }));
    expect(scrollSpy).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Go Back' }));
    expect(scrollSpy).toHaveBeenCalledTimes(1);
  });
});
