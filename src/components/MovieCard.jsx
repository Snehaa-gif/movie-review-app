import { Link } from "react-router-dom";
import { useRatings } from "../context/RatingsContext.jsx";
import { getAverageRating } from "../utils/rating.js";
import Poster from "./Poster.jsx";
import StarRating from "./StarRating.jsx";

/** Card in the movie grid: poster, title, year, genres and average stars */
function MovieCard({ movie, index = 0 }) {
  const { getUserRating } = useRatings();
  const userStars = getUserRating(movie.id);
  const { average, count } = getAverageRating(movie.imdbRating, userStars);

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="animate-fade-in group flex flex-col overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-brand-400/60"
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      <div className="relative">
        <Poster src={movie.poster} title={movie.title} className="aspect-[2/3] w-full" />
        {userStars > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-brand-400 px-2 py-0.5 text-xs font-bold text-slate-950">
            You: {userStars}★
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-2 font-semibold leading-snug group-hover:text-brand-400">{movie.title}</h3>
        <p className="text-sm text-slate-400">{movie.yearLabel || "Year unknown"}</p>
        {movie.genres.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {movie.genres.slice(0, 3).map((genre) => (
              <span key={genre} className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                {genre}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center gap-2 pt-1">
          {count > 0 ? (
            <>
              <StarRating value={average} size={15} />
              <span className="text-sm font-semibold">{average.toFixed(1)}</span>
            </>
          ) : (
            <span className="text-xs text-slate-500">No ratings yet</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
