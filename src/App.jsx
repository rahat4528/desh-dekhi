import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SavedPlacesProvider } from './context/SavedPlacesContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const Places = lazy(() => import('./pages/Places'));
const PlaceDetails = lazy(() => import('./pages/PlaceDetails'));
const MyPlaces = lazy(() => import('./pages/MyPlaces'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));

function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<main id="main-content" className="container page-content" tabIndex={-1}><p>Loading page...</p></main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places" element={<Places />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route path="/my-places" element={<MyPlaces />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <SavedPlacesProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <div className="app-main">
            <AppRoutes />
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </SavedPlacesProvider>
  );
}
