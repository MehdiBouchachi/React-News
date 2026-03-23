// ─── ErrorState ───────────────────────────────────────────────────────────────
// Shown when the initial API request fails

export default function ErrorState({ message }) {
  return (
    <div className="state-box state-error">
      <div className="state-icon">
        <span className="state-icon-glyph">!</span>
      </div>
      <p className="state-eyebrow">API Error</p>
      <p className="state-title">Failed to Load Articles</p>
      <p className="state-body">{message}</p>
      <p className="state-hint">Check your connection or refresh the page.</p>
    </div>
  );
}
