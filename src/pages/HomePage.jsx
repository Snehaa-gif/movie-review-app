import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterBar from "../components/FilterBar.jsx";
import LoadingGrid from "../components/LoadingGrid.jsx";
import MovieCard from "../components/MovieCard.jsx";
import Pagination from "../components/Pagination.jsx";
import SearchBar from "../components/SearchBar.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { useRatings } from "../context/RatingsContext.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { useMovies } from "../hooks/useMovies.js";
import { getAverageRating } from "../utils/rating.js";

const FILTER_KEYS = ["genre", "decade", "rating", "sort"];

/**
 * Home page: search, filters and the movie grid.
 * The search text, page and filters live in the URL, so the back button
 * and shared links keep them.
 */
function HomePage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const page = Number(params.get("page")) || 1;
  const filters = {
    genre: params.get("genre") || "",
    decade: params.get("decade") || "",
    rating: params.get("rating") || "",
    sort: params.get("sort") || "relevance",
  };

  // What the user is typing; the search runs once they pause
  const [input, setInput] = useState(query);
  const debouncedInput = useDebounce(input.trim(), 500);

  // Keep the box in step when the URL changes (e.g. back button)
  useEffect(() => setInput(query), [query]);

  // Put the finished search text in the URL (only searches of 2+ characters)
  useEffect(() => {
    const next = debouncedInput.length >= 2 ? debouncedInput : "";
    if (next === query) return;
    setParams((current) => {
      const updated = new URLSearchParams(current);
      if (next) updated.set("q", next);
      else updated.delete("q");
      updated.delete("page");
      return updated;
    });
  }, [debouncedInput]);

  const { movies, totalResults, loading, error } = useMovies(query, page);
  const { getUserRating } = useRatings();

  /** Update one filter in the URL */
  const setFilter = (name, value) => {
    setParams((current) => {
      const updated = new URLSearchParams(current);
      if (value && !(name === "sort" && value === "relevance")) updated.set(name, value);
      else updated.delete(name);
      return updated;
    });
  };

  const resetFilters = () => {
    setParams((current) => {
      const updated = new URLSearchParams(current);
      FILTER_KEYS.forEach((key) => updated.delete(key));
      return updated;
    });
  };

  const setPage = (nextPage) => {
    setParams((current) => {
      const updated = new URLSearchParams(current);
      updated.set("page", nextPage);
      return updated;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Genre and decade choices come from the movies on screen
  const genres = useMemo(() => [...new Set(movies.flatMap((m) => m.genres))].sort(), [movies]);
  const decades = useMemo(
    () => [...new Set(movies.filter((m) => m.year).map((m) => Math.floor(m.year / 10) * 10))].sort((a, b) => b - a),
    [movies]
  );

  // Apply filters and sorting
  const visibleMovies = useMemo(() => {
    const withAverage = movies.map((movie) => ({
      movie,
      average: getAverageRating(movie.imdbRating, getUserRating(movie.id)).average,
    }));

    const filtered = withAverage.filter(({ movie, average }) => {
      if (filters.genre && !movie.genres.includes(filters.genre)) return false;
      if (filters.decade && Math.floor((movie.year || 0) / 10) * 10 !== Number(filters.decade)) return false;
      if (filters.rating && average < Number(filters.rating)) return false;
      return true;
    });

    const sorters = {
      rating: (a, b) => b.average - a.average,
      newest: (a, b) => (b.movie.year || 0) - (a.movie.year || 0),
      oldest: (a, b) => (a.movie.year || 9999) - (b.movie.year || 9999),
      title: (a, b) => a.movie.title.localeCompare(b.movie.title),
    };
    if (sorters[filters.sort]) filtered.sort(sorters[filters.sort]);

    return filtered.map(({ movie }) => movie);
  }, [movies, filters.genre, filters.decade, filters.rating, filters.sort, getUserRating]);

  const activeFilterCount = ["genre", "decade", "rating"].filter((key) => filters[key]).length + (filters.sort !== "relevance" ? 1 : 0);
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div>
      <section className="py-6 text-center sm:py-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Find it. Read it. <span className="text-brand-400">Rate it.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Search any movie, filter by genre, year or rating, and give it your own star review.
        </p>
      </section>

      <div className="space-y-4 rounded-3xl bg-slate-900/60 p-4 ring-1 ring-slate-800 sm:p-5">
        <SearchBar value={input} onChange={setInput} />
        <FilterBar
          filters={filters}
          onChange={setFilter}
          genres={genres}
          decades={decades}
          onReset={resetFilters}
          activeCount={activeFilterCount}
        />
      </div>

      <div className="mb-4 mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold">{query ? `Results for “${query}”` : "Featured movies"}</h2>
        {!loading && !error && movies.length > 0 && (
          <p className="text-sm text-slate-400">
            Showing {visibleMovies.length} of {movies.length}
            {query && totalResults > movies.length ? ` on this page (${totalResults} matches in total)` : ""}
          </p>
        )}
      </div>

      {loading && <LoadingGrid />}

      {!loading && error && (
        <StatusMessage icon="⚠️" title="Couldn't load movies" tone="error">
          {error}
        </StatusMessage>
      )}

      {!loading && !error && movies.length === 0 && (
        <StatusMessage icon="🎞️" title="No movies found">
          Nothing matches “{query}”. Check the spelling or try another title.
        </StatusMessage>
      )}

      {!loading && !error && movies.length > 0 && visibleMovies.length === 0 && (
        <StatusMessage icon="🧐" title="No movies match these filters">
          <button type="button" onClick={resetFilters} className="font-medium text-brand-400 hover:underline">
            Clear the filters
          </button>{" "}
          to see all {movies.length} movies.
        </StatusMessage>
      )}

      {!loading && !error && visibleMovies.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleMovies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>
      )}

      {!loading && !error && query && <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />}
    </div>
  );
}

export default HomePage;
