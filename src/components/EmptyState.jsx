// ─── EmptyState ───────────────────────────────────────────────────────────────
// Shown when the search returns no results

export default function EmptyState({ search }) {
  return (
    <div className="state-box">
      <div className="state-icon">
        <span className="state-icon-glyph">◌</span>
      </div>
      <p className="state-eyebrow">No Results</p>
      <p className="state-title">No Articles Match Your Search</p>
      <p className="state-body">
        Nothing found for <strong>"{search}"</strong>
      </p>
      <p className="state-hint">
        Try "hooks", "state", "components", or "CSS".
      </p>
    </div>
  );
}
