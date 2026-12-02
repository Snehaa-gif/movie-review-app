import { useEffect, useState } from "react";
import { getFeatured, searchMovies } from "../services/omdb.js";

/**
 * Loads movies for the home page: the featured list when there is no query,
 * otherwise the search results for `query` and `page`.
 * Older requests are cancelled when the query changes.
 */
export function useMovies(query, page) {
  const [state, setState] = useState({ movies: [], totalResults: 0, loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: "" }));

    const load = query
      ? searchMovies(query, page, controller.signal)
      : getFeatured(controller.signal).then((movies) => ({ movies, totalResults: movies.length }));

    load
      .then(({ movies, totalResults }) => setState({ movies, totalResults, loading: false, error: "" }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        setState({ movies: [], totalResults: 0, loading: false, error: error.message });
      });

    return () => controller.abort();
  }, [query, page]);

  return state;
}
