import { MONTHS, getCurrentMonthNumber } from '../utils/season';

export function MonthStrip({ monthNumbers = [] }) {
  const currentMonth = getCurrentMonthNumber();
  const goodMonths = new Set(monthNumbers);

  return (
    <ul className="month-strip" aria-label="Best months to visit">
      {MONTHS.map((month) => {
        const isGood = goodMonths.has(month.number);
        const isCurrent = month.number === currentMonth;

        return (
          <li
            key={month.number}
            className={`month-box ${isGood ? 'is-good' : ''} ${isCurrent ? 'is-current' : ''}`}
          >
            <span className="visually-hidden">{month.name}: </span>
            <span className="month-short" aria-hidden="true">
              {month.short}
            </span>
            <span className="month-status">
              <span aria-hidden="true">{isGood ? '✓ Good' : '—'}</span>
              <span className="visually-hidden">
                {isGood ? 'Recommended' : 'Off-peak'}
              </span>
            </span>
            {isCurrent && (
              <span className="month-now-tag">
                Now<span className="visually-hidden"> (Current month)</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
