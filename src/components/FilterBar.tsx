"use client";

export interface FilterOption {
  id: string;
  label: string;
  options: string[];
}

interface FilterBarProps {
  filters: FilterOption[];
  values: Record<string, string>;
  onChange: (id: string, value: string) => void;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

export default function FilterBar({
  filters,
  values,
  onChange,
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange,
  showSearch = false,
}: FilterBarProps) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-card sm:p-6">
      {showSearch && onSearchChange && (
        <div className="mb-4">
          <label htmlFor="filter-search" className="sr-only">
            Search
          </label>
          <input
            id="filter-search"
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm text-stone-800 placeholder:text-stone-400 focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
          />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filters.map((filter) => (
          <div key={filter.id}>
            <label
              htmlFor={`filter-${filter.id}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-500"
            >
              {filter.label}
            </label>
            <select
              id={`filter-${filter.id}`}
              value={values[filter.id] || ""}
              onChange={(e) => onChange(filter.id, e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-800 focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
            >
              <option value="">All</option>
              {filter.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
