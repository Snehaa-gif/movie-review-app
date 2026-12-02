/** Previous / Next buttons for search results (OMDb returns 10 per page) */
function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const buttonClass =
    "rounded-xl border border-slate-800 px-4 py-2 text-sm font-medium transition hover:border-brand-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-800";

  return (
    <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
      <button type="button" className={buttonClass} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        ← Previous
      </button>
      <span className="text-sm text-slate-400">
        Page {page} of {totalPages}
      </span>
      <button type="button" className={buttonClass} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next →
      </button>
    </nav>
  );
}

export default Pagination;
