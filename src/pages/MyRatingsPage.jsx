import { Link } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import StarRating from "../components/StarRating.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { useRatings } from "../context/RatingsContext.jsx";

/** Every movie the user has rated, newest first, with the option to change or remove it */
function MyRatingsPage() {
  const { ratings, removeRating } = useRatings();
  const rated = Object.entries(ratings)
    .map(([id, rating]) => ({ id, ...rating }))
    .sort((a, b) => b.ratedAt.localeCompare(a.ratedAt));

  if (rated.length === 0) {
    return (
      <StatusMessage icon="⭐" title="You haven't rated any movies yet">
        Open any movie and click the stars to rate it.{" "}
        <Link to="/" className="font-medium text-brand-400 hover:underline">Browse movies</Link>
      </StatusMessage>
    );
  }

  const average = rated.reduce((sum, r) => sum + r.stars, 0) / rated.length;

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My Ratings</h1>
          <p className="mt-1 text-slate-400">
            {rated.length} movie{rated.length > 1 ? "s" : ""} rated · your average {average.toFixed(1)}★
          </p>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rated.map((item) => (
          <li key={item.id} className="flex gap-4 rounded-2xl bg-slate-900 p-3 ring-1 ring-slate-800">
            <Link to={`/movie/${item.id}`} className="shrink-0">
              <Poster src={item.poster} title={item.title} className="h-28 w-[4.7rem] rounded-lg" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <Link to={`/movie/${item.id}`} className="truncate font-semibold hover:text-brand-400">
                {item.title}
              </Link>
              <p className="text-sm text-slate-400">{item.year}</p>
              <div className="mt-2">
                <StarRating value={item.stars} size={18} />
              </div>
              <div className="mt-auto flex gap-3 pt-2 text-xs">
                <Link to={`/movie/${item.id}`} className="text-brand-400 hover:underline">Change</Link>
                <button type="button" onClick={() => removeRating(item.id)} className="text-slate-400 hover:text-white">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyRatingsPage;
