// ─── Header ───────────────────────────────────────────────────────────────────

export default function Header({ total, online }) {
  const now = new Date();
  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header className="header">
      <div className="edition-strip">
        <div className="edition-left">
          <span className="edition-tag">React Workshop</span>
          <span className="edition-dot" />
          <span className="edition-tag">Session 03 — Hooks & APIs</span>
        </div>
        <div className="edition-center">
          <span className="edition-name">✦ The Daily Feed ✦</span>
        </div>
        <div className="edition-right">
          <span className="edition-tag">{date}</span>
          <span className="edition-dot" />
          <span className="edition-tag edition-time">{time}</span>
        </div>
      </div>

      <div className="header-rule-heavy" />

      <div className="masthead">
        <div className="masthead-inner">
          <span className="masthead-word">React</span>
          <div className="masthead-divider">
            <span className="masthead-ornament">◆</span>
          </div>
          <span className="masthead-word masthead-accent">News</span>
        </div>
        <div className="masthead-tagline-row">
          <span className="masthead-rule-left" />
          <span className="masthead-tagline">
            Real articles from DEV.to · <em>useEffect</em> · <em>useState</em> ·{" "}
            <em>fetch()</em>
          </span>
          <span className="masthead-rule-right" />
        </div>
      </div>

      <div className="header-rule-double" />

      <div className="header-columns">
        <div className="hcol">
          <p className="hcol-label">About This Feed</p>
          <p className="hcol-body">
            Real articles written by real developers — pulled live from the
            DEV.to public API. No mock data. Every title, author, and paragraph
            you see here came from an actual HTTP response.
          </p>
        </div>
        <div className="hcol-divider" />
        <div className="hcol hcol-center">
          <p className="hcol-label">Today's Edition</p>
          <div className="stats-grid">
            <div className="stat">
              <span className="stat-num">{total}</span>
              <span className="stat-lbl">Articles</span>
            </div>
            <div className="stat">
              <span className="stat-num">DEV</span>
              <span className="stat-lbl">Source</span>
            </div>
            <div className="stat">
              <span
                className="stat-num"
                style={{
                  color: online ? "var(--red)" : "var(--ink-4)",
                  fontSize: "1.2rem",
                }}
              >
                {online ? "●" : "○"}
              </span>
              <span className="stat-lbl">{online ? "Live" : "Loading"}</span>
            </div>
          </div>
        </div>
        <div className="hcol-divider" />
        <div className="hcol">
          <p className="hcol-label">What You'll Learn</p>
          <ul className="hcol-list">
            <li>
              <code>useState</code> — storing & updating data
            </li>
            <li>
              <code>useEffect</code> — fetching on mount & on demand
            </li>
            <li>
              <code>map()</code> — rendering lists from arrays
            </li>
            <li>Loading, error & empty states</li>
          </ul>
        </div>
      </div>

      <div className="header-rule-heavy" />
    </header>
  );
}
