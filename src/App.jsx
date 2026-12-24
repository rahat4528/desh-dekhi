import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SavedPlacesProvider } from './context/SavedPlacesContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Places from './pages/Places';
import PlaceDetails from './pages/PlaceDetails';
import MyPlaces from './pages/MyPlaces';
import About from './pages/About';
import NotFound from './pages/NotFound';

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
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/places" element={<Places />} />
                <Route path="/places/:id" element={<PlaceDetails />} />
                <Route path="/my-places" element={<MyPlaces />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </SavedPlacesProvider>
  );
}
