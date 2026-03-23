import { LIMITS } from "../helpers/constants.js";

// ─── Toolbar ──────────────────────────────────────────────────────────────────

export default function Toolbar({
  search,
  onSearch,
  limit,
  onLimit,
  visible,
  total,
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-inner">
        <div className="toolbar-left">
          <span className="toolbar-label">Show</span>
          <div className="btn-group">
            {LIMITS.map((l) => (
              <button
                key={l}
                className={`btn ${limit === l ? "active" : ""}`}
                onClick={() => onLimit(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <span className="toolbar-sep" />
          <span className="tally">
            Showing <strong>{visible}</strong> of <strong>{total}</strong>{" "}
            articles
          </span>
        </div>

        <div className="toolbar-right">
          <div className="search-wrap">
            <span className="search-prefix">SEARCH</span>
            <input
              className="search"
              type="text"
              placeholder="title or tag…"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => onSearch("")}>
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
