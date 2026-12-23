import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PLACES } from '../data/places';
import { getCurrentMonthNumber, getMonthName, pickSurprisePlace } from '../utils/season';

export function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const currentMonthName = getMonthName(getCurrentMonthNumber());

  function handleSearchSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/places?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/places');
    }
  }

  function handleSurpriseMe() {
    const picked = pickSurprisePlace(PLACES, getCurrentMonthNumber());
    if (picked) {
      navigate(`/places/${picked.id}`);
    }
  }

  return (
    <section className="hero">
      <div className="container hero-inner">
        <p className="hero-eyebrow">
          Season-Wise Travel Guide to Bangladesh • {currentMonthName} picks ready
        </p>
        <h1 className="hero-title">
          Desh Dekhi <span className="hero-title-bn" lang="bn">দেশ দেখি</span>
        </h1>
        <p className="hero-subtitle">
          Let&apos;s see our country — find where to go in Bangladesh, and when.
        </p>

        <form className="hero-search-form" role="search" onSubmit={handleSearchSubmit}>
          <label htmlFor="hero-search-input" className="visually-hidden">
            Search destinations by name, Bangla name, district, or division
          </label>
          <input
            id="hero-search-input"
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Cox's Bazar, সুন্দরবন, Sylhet..."
          />
          <div className="hero-actions">
            <button type="submit" className="btn btn-primary">
              Search
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleSurpriseMe}
            >
              Surprise me
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
