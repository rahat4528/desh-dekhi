import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SavedPlacesProvider } from '../context/SavedPlacesContext';
import Places from '../pages/Places';
import PlaceDetails from '../pages/PlaceDetails';
import MyPlaces from '../pages/MyPlaces';
import NotFound from '../pages/NotFound';
import { ThemeToggle } from '../components/ThemeToggle';
import { ShareButton } from '../components/ShareButton';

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

  it('toggles wishlist and visited and persists across remounts', async () => {
    const user = userEvent.setup();
    const { unmount } = renderWithRouter(
      '/places/sundarbans',
      <Routes>
        <Route path="/places/:id" element={<PlaceDetails />} />
      </Routes>
    );

    const wishBtn = screen.getByRole('button', { name: /add sundarbans to wishlist/i });
    const visitBtn = screen.getByRole('button', { name: /mark sundarbans as visited/i });

    await user.click(wishBtn);
    await user.click(visitBtn);

    expect(wishBtn).toHaveAttribute('aria-pressed', 'true');
    expect(visitBtn).toHaveAttribute('aria-pressed', 'true');

    unmount();

    renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );

    expect(screen.getByRole('tab', { name: /Wishlist \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Visited \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sundarbans' })).toBeInTheDocument();

    // Toggling from the card button works independently without navigating
    await user.click(screen.getByRole('button', { name: /remove sundarbans from wishlist/i }));
    expect(screen.getByRole('tab', { name: /Wishlist \(0\)/ })).toBeInTheDocument();
  });

  it('does not crash when localStorage contains corrupted JSON or throws', async () => {
    window.localStorage.setItem('jk_wishlist', '{not-valid-json');
    window.localStorage.setItem('jk_visited', '["unknown-id", 42, "sundarbans"]');

    const firstMount = renderWithRouter(
      '/my-places',
      <Routes>
        <Route path="/my-places" element={<MyPlaces />} />
      </Routes>
    );
    expect(screen.getByRole('tab', { name: /Wishlist \(0\)/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Visited \(1\)/ })).toBeInTheDocument();
    firstMount.unmount();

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

  it('toggles theme and updates jk_theme', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const btn = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(btn);

    expect(window.localStorage.getItem('jk_theme')).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });

  it('handles ShareButton clipboard copy, text fallback, and cancelled share sheet', async () => {
    const user = userEvent.setup();
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    // 1. Cancelled navigator.share shows no error
    const abortErr = new Error('cancelled');
    abortErr.name = 'AbortError';
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockRejectedValue(abortErr),
      configurable: true,
    });
    render(<ShareButton title="Sundarbans" text="Mangrove" />);
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    // 2. Clipboard fallback shows "Link copied"
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('status')).toHaveTextContent('Link copied');

    // 3. Both failing shows link text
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
});
