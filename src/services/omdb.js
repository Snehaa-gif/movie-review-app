/**
 * OMDb API helpers.
 * The key comes from VITE_OMDB_API_KEY (see .env.example).
 * Search results from OMDb only include title, year and poster, so each result is
 * followed by a details request to get genre, rating and plot for the cards and filters.
 */
const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Movies shown on the home page before the user searches
export const FEATURED_IDS = [
  "tt0111161", "tt0468569", "tt1375666", "tt0816692", "tt0110912", "tt0133093",
  "tt4154796", "tt0109830", "tt6751668", "tt2582802", "tt0245429", "tt0114709",
];

// Details already fetched in this session, keyed by IMDb id
const detailsCache = new Map();

/** Call OMDb with the given query parameters and return the JSON body */
async function request(params, signal) {
  if (!API_KEY) {
    throw new Error("The OMDb API key is missing. Add VITE_OMDB_API_KEY to your .env file.");
  }
  const url = new URL(API_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params }).toString();

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Movie service error (${response.status}). Please try again.`);
  }
  return response.json();
}

/** Turn "N/A" (OMDb's empty value) into an empty string */
const clean = (value) => (value && value !== "N/A" ? value : "");

/** Convert an OMDb details object into the shape the app uses */
function toMovie(data) {
  const imdbRating = parseFloat(data.imdbRating);
  return {
    id: data.imdbID,
    title: data.Title,
    year: parseInt(data.Year, 10) || null,
    yearLabel: clean(data.Year),
    poster: clean(data.Poster),
    genres: clean(data.Genre) ? data.Genre.split(",").map((g) => g.trim()) : [],
    plot: clean(data.Plot),
    actors: clean(data.Actors),
    director: clean(data.Director),
    writer: clean(data.Writer),
    released: clean(data.Released),
    runtime: clean(data.Runtime),
    rated: clean(data.Rated),
    language: clean(data.Language),
    country: clean(data.Country),
    awards: clean(data.Awards),
    imdbRating: Number.isNaN(imdbRating) ? null : imdbRating,
    imdbVotes: clean(data.imdbVotes),
  };
}

/** Get the full details of one movie by its IMDb id */
export async function getMovie(id, signal) {
  if (detailsCache.has(id)) return detailsCache.get(id);

  const data = await request({ i: id, plot: "full" }, signal);
  if (data.Response === "False") {
    throw new Error(data.Error === "Incorrect IMDb ID." ? "Movie not found." : data.Error);
  }
  const movie = toMovie(data);
  detailsCache.set(id, movie);
  return movie;
}

/** Get details for several ids; a failed one falls back to the basic search data */
async function getMany(items, signal) {
  return Promise.all(
    items.map(async (item) => {
      try {
        return await getMovie(item.imdbID, signal);
      } catch (error) {
        if (error.name === "AbortError") throw error;
        return toMovie(item);
      }
    })
  );
}

/** The curated list shown before any search */
export function getFeatured(signal) {
  return getMany(FEATURED_IDS.map((imdbID) => ({ imdbID })), signal);
}

/**
 * Search movies by title.
 * Returns { movies, totalResults } for the requested page (10 per page).
 */
export async function searchMovies(query, page = 1, signal) {
  const data = await request({ s: query, type: "movie", page }, signal);

  if (data.Response === "False") {
    if (data.Error === "Movie not found!") return { movies: [], totalResults: 0 };
    if (data.Error === "Too many results.") {
      throw new Error("Too many matches. Please type a more specific title.");
    }
    throw new Error(data.Error || "Something went wrong. Please try again.");
  }

  const movies = await getMany(data.Search, signal);
  return { movies, totalResults: Number(data.totalResults) || 0 };
}
