import { useState } from "react";

/** Movie poster with a placeholder when there is no image or it fails to load */
function Poster({ src, title, className = "" }) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className={`grid place-items-center bg-slate-800 p-4 text-center ${className}`}>
        <div>
          <div className="text-4xl text-slate-600">🎬</div>
          <p className="mt-2 line-clamp-3 text-sm font-medium text-slate-400">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${title} poster`}
      loading="lazy"
      onError={() => setBroken(true)}
      className={`object-cover ${className}`}
    />
  );
}

export default Poster;
