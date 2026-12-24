import { Link } from 'react-router-dom';

export function DivisionCard({ division, count }) {
  return (
    <Link
      to={`/places?division=${encodeURIComponent(division.name)}`}
      className="division-card"
    >
      <span className="division-name">{division.name}</span>
      <span className="division-bn" lang="bn">
        {division.nameBn}
      </span>
      <span className="division-count">
        {count} {count === 1 ? 'place' : 'places'}
      </span>
    </Link>
  );
}
