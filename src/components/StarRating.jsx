import { useState } from "react";
import { STAR_LABELS } from "../utils/rating.js";

const STARS = [1, 2, 3, 4, 5];

/** One star icon; `fill` is how much of it is coloured, from 0 to 1 */
function Star({ fill, size }) {
  return (
    <span className="relative inline-block leading-none" style={{ fontSize: size }} aria-hidden="true">
      <span className="text-slate-700">★</span>
      <span
        className="absolute inset-0 overflow-hidden text-brand-400"
        style={{ width: `${Math.max(0, Math.min(1, fill)) * 100}%` }}
      >
        ★
      </span>
    </span>
  );
}

/**
 * Star rating.
 * - Read-only (no onRate): shows `value`, with partial stars for decimals like 4.3.
 * - Interactive (onRate given): hover to preview, click to rate, keyboard arrows supported.
 */
function StarRating({ value = 0, onRate, size = 20, showLabel = false }) {
  const [hover, setHover] = useState(0);

  if (!onRate) {
    return (
      <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
        {STARS.map((star) => (
          <Star key={star} fill={value - (star - 1)} size={size} />
        ))}
      </span>
    );
  }

  const shown = hover || value;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div role="radiogroup" aria-label="Your rating" className="inline-flex gap-1" onMouseLeave={() => setHover(0)}>
        {STARS.map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(star)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(0)}
            onClick={() => onRate(star)}
            className="rounded transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <Star fill={shown >= star ? 1 : 0} size={size} />
          </button>
        ))}
      </div>
      {showLabel && (
        <span className="min-w-20 text-sm font-medium text-slate-300">
          {shown ? STAR_LABELS[shown] : "Not rated"}
        </span>
      )}
    </div>
  );
}

export default StarRating;
