export interface TableFormFilters {
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  onFilterChange?: (value: string) => void;
  onSortChange?: (value: string) => void;
}
