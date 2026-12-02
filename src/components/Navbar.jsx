import { Link, NavLink } from "react-router-dom";
import { useRatings } from "../context/RatingsContext.jsx";

/** Top bar with the logo and links to Browse and My Ratings */
function Navbar() {
  const { ratings } = useRatings();
  const ratedCount = Object.keys(ratings).length;

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400 text-slate-950">★</span>
          <span>
            Reel<span className="text-brand-400">Rate</span>
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Browse
          </NavLink>
          <NavLink to="/my-ratings" className={linkClass}>
            My Ratings
            {ratedCount > 0 && (
              <span className="ml-1.5 rounded-full bg-brand-400 px-1.5 py-0.5 text-xs font-bold text-slate-950">
                {ratedCount}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
