/**
 * Filters for the loaded movies: genre, decade, minimum rating, and sort order.
 * `filters` holds the current values; `onChange(name, value)` updates one of them.
 */
const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A-Z" },
];

const RATING_OPTIONS = [
  { value: "", label: "Any rating" },
  { value: "4", label: "4★ and up" },
  { value: "3", label: "3★ and up" },
  { value: "2", label: "2★ and up" },
];

function Select({ label, value, onChange, children }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-slate-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm normal-case tracking-normal text-slate-100 outline-none focus:border-brand-400"
      >
        {children}
      </select>
    </label>
  );
}

function FilterBar({ filters, onChange, genres, decades, onReset, activeCount }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:items-end">
      <Select label="Genre" value={filters.genre} onChange={(v) => onChange("genre", v)}>
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre} value={genre}>{genre}</option>
        ))}
      </Select>
      <Select label="Year" value={filters.decade} onChange={(v) => onChange("decade", v)}>
        <option value="">Any year</option>
        {decades.map((decade) => (
          <option key={decade} value={decade}>{decade}s</option>
        ))}
      </Select>
      <Select label="Rating" value={filters.rating} onChange={(v) => onChange("rating", v)}>
        {RATING_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </Select>
      <Select label="Sort by" value={filters.sort} onChange={(v) => onChange("sort", v)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </Select>
      {activeCount > 0 && (
        <button
          type="button"
          onClick={onReset}
          className="col-span-2 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-400 hover:bg-slate-900 sm:col-span-4 lg:col-span-1"
        >
          Clear filters ({activeCount})
        </button>
      )}
    </div>
  );
}

export default FilterBar;
