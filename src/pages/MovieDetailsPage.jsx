import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import StarRating from "../components/StarRating.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { useRatings } from "../context/RatingsContext.jsx";
import { getMovie } from "../services/omdb.js";
import { getAverageRating, imdbToStars, MOCK_VOTES } from "../utils/rating.js";

/** One labelled fact, e.g. "Runtime: 148 min" (hidden when empty) */
function Fact({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-200">{value}</dd>
    </div>
  );
}

/** Details page for one movie, with the star rating box */
function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserRating, rateMovie, removeRating } = useRatings();
  const [state, setState] = useState({ movie: null, loading: true, error: "" });
  const [justRated, setJustRated] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setState({ movie: null, loading: true, error: "" });
    getMovie(id, controller.signal)
      .then((movie) => setState({ movie, loading: false, error: "" }))
      .catch((error) => {
        if (error.name !== "AbortError") setState({ movie: null, loading: false, error: error.message });
      });
    return () => controller.abort();
  }, [id]);

  if (state.loading) {
    return <StatusMessage icon="🍿" title="Loading movie details..." />;
  }
  if (state.error) {
    return (
      <StatusMessage icon="⚠️" title="Couldn't load this movie" tone="error">
        {state.error}{" "}
        <Link to="/" className="font-medium text-brand-400 hover:underline">Back to browse</Link>
      </StatusMessage>
    );
  }

  const { movie } = state;
  const userStars = getUserRating(movie.id);
  const { average, count } = getAverageRating(movie.imdbRating, userStars);

  const handleRate = (stars) => {
    rateMovie(movie, stars);
    setJustRated(true);
  };

  return (
    <article className="animate-fade-in">
      <button
        type="button"
        onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}
        className="mb-6 text-sm font-medium text-slate-400 hover:text-white"
      >
        ← Back
      </button>

      <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
        <Poster src={movie.poster} title={movie.title} className="aspect-[2/3] w-full max-w-xs rounded-2xl shadow-2xl shadow-black/50 md:max-w-none" />

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{movie.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400">
            {movie.yearLabel && <span>{movie.yearLabel}</span>}
            {movie.rated && <span className="rounded border border-slate-700 px-1.5 text-xs">{movie.rated}</span>}
            {movie.runtime && <span>{movie.runtime}</span>}
          </p>
          {movie.genres.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <Link
                  key={genre}
                  to={`/?genre=${encodeURIComponent(genre)}`}
                  className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200 hover:bg-slate-700"
                >
                  {genre}
                </Link>
              ))}
            </div>
          )}

          {/* Ratings: average and the user's own stars */}
          <section className="mt-6 grid gap-4 rounded-2xl bg-slate-900 p-5 ring-1 ring-slate-800 sm:grid-cols-2" aria-label="Ratings">
            <div>
              <h2 className="text-xs font-medium uppercase tracking-wide text-slate-500">Average rating</h2>
              {count > 0 ? (
                <>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-4xl font-extrabold">{average.toFixed(1)}</span>
                    <StarRating value={average} size={22} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {count} rating{count > 1 ? "s" : ""}
                    {movie.imdbRating ? ` · IMDb ${movie.imdbRating}/10 (${imdbToStars(movie.imdbRating).toFixed(1)}★, counted as ${MOCK_VOTES} votes)` : ""}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-slate-400">No ratings yet. Be the first!</p>
              )}
            </div>
            <div>
              <h2 className="text-xs font-medium uppercase tracking-wide text-slate-500">Your rating</h2>
              <div className="mt-3">
                <StarRating value={userStars} onRate={handleRate} size={30} showLabel />
              </div>
              <div className="mt-2 min-h-5 text-xs" aria-live="polite">
                {justRated && userStars > 0 && <span className="text-emerald-400">Saved: you rated it {userStars}/5.</span>}
                {userStars > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      removeRating(movie.id);
                      setJustRated(false);
                    }}
                    className="ml-2 text-slate-400 underline hover:text-white"
                  >
                    Remove my rating
                  </button>
                )}
              </div>
            </div>
          </section>

          {movie.plot && (
            <section className="mt-6">
              <h2 className="text-lg font-bold">Storyline</h2>
              <p className="mt-2 leading-relaxed text-slate-300">{movie.plot}</p>
            </section>
          )}

          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <Fact label="Cast" value={movie.actors} />
            <Fact label="Director" value={movie.director} />
            <Fact label="Writer" value={movie.writer} />
            <Fact label="Released" value={movie.released} />
            <Fact label="Language" value={movie.language} />
            <Fact label="Country" value={movie.country} />
            <Fact label="Awards" value={movie.awards} />
            <Fact label="IMDb votes" value={movie.imdbVotes} />
          </dl>
        </div>
      </div>
    </article>
  );
}

export default MovieDetailsPage;
