import { useNavigate } from 'react-router-dom';
import { PLACES } from '../data/places';
import { getCurrentMonthNumber, pickSurprisePlace } from '../utils/season';

export function SurpriseButton({ className = 'btn btn-secondary' }) {
  const navigate = useNavigate();

  function handleSurprise() {
    const picked = pickSurprisePlace(PLACES, getCurrentMonthNumber());
    if (picked) {
      navigate(`/places/${picked.id}`);
    }
  }

  return (
    <button type="button" className={className} onClick={handleSurprise}>
      Surprise me
    </button>
  );
}
