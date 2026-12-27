import { DIVISIONS } from '../data/places';
import { FilterChipGroup } from './FilterChipGroup';

const DIVISION_NAMES = DIVISIONS.map((d) => d.name);

export function DivisionFilter({ selected, onSelect }) {
  return (
    <FilterChipGroup
      label="Division"
      labelId="division-filter-label"
      options={DIVISION_NAMES}
      selected={selected}
      onSelect={onSelect}
    />
  );
}
