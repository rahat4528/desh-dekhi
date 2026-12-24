import { MONTHS, getCurrentMonthNumber } from '../utils/season';

export function MonthStrip({ monthNumbers = [] }) {
  const currentMonth = getCurrentMonthNumber();
  const goodMonths = new Set(monthNumbers);

  return (
    <div className="month-strip" role="list" aria-label="Best months to visit">
      {MONTHS.map((month) => {
        const isGood = goodMonths.has(month.number);
        const isCurrent = month.number === currentMonth;

        return (
          <div
            key={month.number}
            role="listitem"
            className={`month-box ${isGood ? 'is-good' : ''} ${isCurrent ? 'is-current' : ''}`}
            aria-label={`${month.name}: ${isGood ? 'Recommended' : 'Off-peak'}${isCurrent ? ' (Current month)' : ''}`}
          >
            <span className="month-short">{month.short}</span>
            <span className="month-status" aria-hidden="true">
              {isGood ? '✓ Good' : '—'}
            </span>
            {isCurrent && <span className="month-now-tag">Now</span>}
          </div>
        );
      })}
    </div>
  );
}
