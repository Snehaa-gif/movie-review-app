/** Centered message for loading, empty and error states */
function StatusMessage({ icon, title, children, tone = "default" }) {
  const toneClass = tone === "error" ? "text-red-300" : "text-slate-300";
  return (
    <div className="animate-fade-in flex flex-col items-center py-16 text-center" role={tone === "error" ? "alert" : "status"}>
      <div className="text-5xl" aria-hidden="true">{icon}</div>
      <h2 className={`mt-4 text-lg font-semibold ${toneClass}`}>{title}</h2>
      {children && <div className="mt-2 max-w-md text-sm text-slate-400">{children}</div>}
    </div>
  );
}

export default StatusMessage;
