import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Stores the user's star ratings in localStorage so they survive a page reload.
 * Shape: { [imdbId]: { stars, title, poster, year, imdbRating, ratedAt } }
 */
const STORAGE_KEY = "reelrate-ratings";
const RatingsContext = createContext(null);

/** Read saved ratings, ignoring broken or missing data */
function loadRatings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

export function RatingsProvider({ children }) {
  const [ratings, setRatings] = useState(loadRatings);

  // Save every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
  }, [ratings]);

  /** Set (or change) the user's rating for a movie */
  const rateMovie = useCallback((movie, stars) => {
    setRatings((current) => ({
      ...current,
      [movie.id]: {
        stars,
        title: movie.title,
        poster: movie.poster,
        year: movie.yearLabel,
        imdbRating: movie.imdbRating,
        genres: movie.genres,
        ratedAt: new Date().toISOString(),
      },
    }));
  }, []);

  /** Remove the user's rating for a movie */
  const removeRating = useCallback((id) => {
    setRatings((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      ratings,
      rateMovie,
      removeRating,
      getUserRating: (id) => ratings[id]?.stars || 0,
    }),
    [ratings, rateMovie, removeRating]
  );

  return <RatingsContext.Provider value={value}>{children}</RatingsContext.Provider>;
}

/** Access the ratings from any component */
export function useRatings() {
  const context = useContext(RatingsContext);
  if (!context) throw new Error("useRatings must be used inside RatingsProvider");
  return context;
}
