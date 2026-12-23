import { MONTHS, getCurrentMonthNumber, getMonthName } from '../utils/season';

export function MonthSelect({ value, onChange, id = 'month-filter' }) {
  const currentMonthName = getMonthName(getCurrentMonthNumber());

  return (
    <div className="select-field">
      <label htmlFor={id} className="filter-label">
        Month
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Any month</option>
        <option value="this">This month ({currentMonthName})</option>
        {MONTHS.map((month) => (
          <option key={month.number} value={String(month.number)}>
            {month.name}
          </option>
        ))}
      </select>
    </div>
  );
}
