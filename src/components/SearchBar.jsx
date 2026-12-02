/** Search input for movie titles, with a clear button */
function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search movies by title, e.g. Inception"
        aria-label="Search movies by title"
        className="w-full rounded-2xl border border-slate-800 bg-slate-900 py-3.5 pl-12 pr-12 text-base outline-none transition placeholder:text-slate-500 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
