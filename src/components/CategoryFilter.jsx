import { CATEGORIES } from '../data/places';
import { FilterChipGroup } from './FilterChipGroup';

export function CategoryFilter({ selected, onSelect }) {
  return (
    <FilterChipGroup
      label="Category"
      labelId="category-filter-label"
      options={CATEGORIES}
      selected={selected}
      onSelect={onSelect}
    />
  );
}
