export function SortSelect({ value, onChange, id = 'sort-select' }) {
  return (
    <div className="select-field">
      <label htmlFor={id} className="filter-label">
        Sort by
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="featured">Featured first</option>
        <option value="az">A to Z</option>
        <option value="season">In season first</option>
      </select>
    </div>
  );
}
