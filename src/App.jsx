import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SavedPlacesProvider } from './context/SavedPlacesContext';
import { ScrollToTop } from './components/ScrollToTop';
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places" element={<Places />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route path="/my-places" element={<MyPlaces />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </SavedPlacesProvider>
  );
}
