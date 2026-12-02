/** Grey placeholder cards shown while movies load */
function LoadingGrid({ count = 10 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" role="status" aria-label="Loading movies">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-slate-800">
          <div className="aspect-[2/3] bg-slate-800" />
          <div className="space-y-2 p-3">
            <div className="h-4 w-3/4 rounded bg-slate-800" />
            <div className="h-3 w-1/3 rounded bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingGrid;
