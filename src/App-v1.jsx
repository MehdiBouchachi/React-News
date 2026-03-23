import { useState, useEffect } from "react";

const API_URL = "https://dev.to/api/articles?tag=react&per_page=24&top=1";
const LIMITS = [6, 12, 24, "All"];

// Strip markdown syntax so we get clean readable prose
function stripMarkdown(md = "") {
  return md
    .replace(/```[\s\S]*?```/g, "") // remove code blocks
    .replace(/`[^`]+`/g, (m) => m.slice(1, -1)) // inline code → plain text
    .replace(/#{1,6}\s+/g, "") // headings
    .replace(/!\[.*?\]\(.*?\)/g, "") // images
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links → label only
    .replace(/(\*\*|__)(.*?)\1/g, "$2") // bold
    .replace(/(\*|_)(.*?)\1/g, "$2") // italic
    .replace(/^[-*+]\s+/gm, "") // bullets
    .replace(/^\d+\.\s+/gm, "") // numbered lists
    .replace(/^>\s+/gm, "") // blockquotes
    .replace(/---+/g, "") // hr
    .replace(/\n{3,}/g, "\n\n") // collapse blank lines
    .trim();
}

// Pull first N non-empty paragraphs from plain text
function getFirstParagraphs(text, count = 4) {
  return text
    .split("\n\n")
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter((p) => p.length > 60)
    .slice(0, count);
}

// ─── Header ───────────────────────────────────────────────────────────────────

function Header({ total, online }) {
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
          <span className="edition-tag">Session 02 — Hooks & APIs</span>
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
          <span className="masthead-word masthead-accent">Dispatch</span>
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

// ─── Toolbar ──────────────────────────────────────────────────────────────────

function Toolbar({ search, onSearch, limit, onLimit, visible, total }) {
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

// ─── Article Body — fetches full content on demand ────────────────────────────

function ArticleBody({ postId, postUrl }) {
  const [body, setBody] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the full article the first time this component mounts
  useEffect(() => {
    async function fetchBody() {
      try {
        setLoading(true);
        const res = await fetch(`https://dev.to/api/articles/${postId}`);
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        const clean = stripMarkdown(data.body_markdown || "");
        const paras = getFirstParagraphs(clean, 4);
        setBody(paras);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBody();
  }, [postId]);

  if (loading) {
    return (
      <div className="body-loading">
        <div className="body-skeleton" />
        <div className="body-skeleton body-skeleton--short" />
        <div className="body-skeleton" />
        <div className="body-skeleton body-skeleton--mid" />
      </div>
    );
  }

  if (error || !body || body.length === 0) {
    return (
      <div className="body-fallback">
        <p>Full content unavailable. Read the complete article on DEV.to.</p>
      </div>
    );
  }

  return (
    <div className="body-content">
      {body.map((para, i) => (
        <p key={i} className="body-para">
          {para}
        </p>
      ))}
      <a href={postUrl} target="_blank" rel="noreferrer" className="read-link">
        Continue reading on DEV.to →
      </a>
    </div>
  );
}

// ─── Featured Post ────────────────────────────────────────────────────────────

function FeaturedPost({ post }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`featured ${open ? "featured--open" : ""}`}>
      <div className="featured-head">
        <div className="featured-labels">
          <span className="featured-eyebrow">Featured Article</span>
          <span className="feat-sep">—</span>
          {post.tag_list[0] && (
            <span className="feat-tag">{post.tag_list[0]}</span>
          )}
        </div>
        <div className="featured-meta-right">
          <span className="feat-id">by {post.user.name}</span>
          <span className="feat-sep">·</span>
          <span className="feat-time">
            {post.reading_time_minutes} min read
          </span>
          <span className="feat-sep">·</span>
          <span className="feat-words">♥ {post.public_reactions_count}</span>
        </div>
      </div>

      <h2 className="featured-title" onClick={() => setOpen(!open)}>
        {post.title}
      </h2>

      <blockquote className="pull-quote">
        <span className="pull-open">"</span>
        {post.description}
        <span className="pull-close">"</span>
      </blockquote>

      {/* Only mount ArticleBody when open — this is when the fetch fires */}
      <div className={`featured-body ${open ? "featured-body--open" : ""}`}>
        {open && <ArticleBody postId={post.id} postUrl={post.url} />}
      </div>

      <div className="featured-footer">
        <button className="feat-toggle" onClick={() => setOpen(!open)}>
          <span className="feat-arrow">{open ? "↑" : "↓"}</span>
          {open ? "Collapse article" : "Read full article"}
        </button>
        <div className="feat-progress-wrap">
          <div
            className="feat-progress-bar"
            style={{ width: open ? "100%" : "0%" }}
          />
        </div>
      </div>
    </article>
  );
}

// ─── Regular Entry ────────────────────────────────────────────────────────────

function PostEntry({ post, index }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`entry ${open ? "entry--open" : ""}`}>
      <div className="entry-index">
        <span className="entry-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="entry-vline" />
      </div>

      <div className="entry-content">
        <div className="entry-meta-row">
          <div className="entry-labels">
            {post.tag_list[0] && (
              <span className="e-tag">{post.tag_list[0]}</span>
            )}
            <span className="e-sep">·</span>
            <span className="e-time">{post.reading_time_minutes} min</span>
            <span className="e-sep">·</span>
            <span className="e-id">♥ {post.public_reactions_count}</span>
          </div>
          {open && <span className="e-open-badge">Reading</span>}
        </div>

        <h2 className="entry-title" onClick={() => setOpen(!open)}>
          {post.title}
        </h2>

        <p className="entry-teaser">
          <span className="teaser-mark">"</span>
          {post.description}
          <span className="teaser-mark">"</span>
        </p>

        {/* ArticleBody mounts only when open, triggering the fetch */}
        <div className={`entry-body ${open ? "entry-body--open" : ""}`}>
          <div className="entry-body-inner">
            {open && <ArticleBody postId={post.id} postUrl={post.url} />}
          </div>
        </div>

        <div className="entry-footer">
          <button className="entry-toggle" onClick={() => setOpen(!open)}>
            <span className="toggle-glyph">{open ? "↑" : "→"}</span>
            {open ? "Collapse" : "Read dispatch"}
          </button>
          <div className="entry-dots">
            <span className={`edot ${open ? "edot--on" : ""}`} />
            <span className="edot" />
            <span className="edot" />
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── Feed ─────────────────────────────────────────────────────────────────────

function Feed({ posts }) {
  const [first, ...rest] = posts;

  return (
    <section className="feed">
      <div className="feed-header">
        <div className="feed-label-wrap">
          <span className="feed-rule-left" />
          <span className="feed-label">Latest Dispatches</span>
          <span className="feed-rule-right" />
        </div>
        <span className="feed-count">{posts.length} articles</span>
      </div>

      {first && <FeaturedPost post={first} />}

      {rest.length > 0 && (
        <div className="feed-divider">
          <span className="feed-div-rule" />
          <span className="feed-div-text">More Dispatches</span>
          <span className="feed-div-rule" />
        </div>
      )}

      {rest.map((post, i) => (
        <PostEntry key={post.id} post={post} index={i + 1} />
      ))}
    </section>
  );
}

// ─── Skeleton (initial page load) ─────────────────────────────────────────────

function SkeletonFeatured() {
  return (
    <div className="featured sk-block-wrap">
      <div className="skeleton-block sk-lbl" />
      <div className="skeleton-block sk-ftitle" />
      <div className="skeleton-block sk-ftitle sk-ftitle2" />
      <div className="skeleton-block sk-quote" />
      <div className="skeleton-block sk-body" />
      <div className="skeleton-block sk-body sk-body2" />
    </div>
  );
}

function SkeletonEntry() {
  return (
    <div className="entry sk-block-wrap">
      <div className="entry-index">
        <div className="skeleton-block sk-num" />
      </div>
      <div className="entry-content">
        <div className="skeleton-block sk-lbl" />
        <div className="skeleton-block sk-etitle" />
        <div className="skeleton-block sk-etitle sk-etitle2" />
        <div className="skeleton-block sk-ebody" />
        <div className="skeleton-block sk-ebody sk-ebody2" />
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="feed">
      <div className="feed-header">
        <div className="feed-label-wrap">
          <span className="feed-rule-left" />
          <span className="feed-label" style={{ opacity: 0.25 }}>
            Latest Dispatches
          </span>
          <span className="feed-rule-right" />
        </div>
      </div>
      <SkeletonFeatured />
      <div className="feed-divider">
        <span className="feed-div-rule" />
        <span className="feed-div-text" style={{ opacity: 0.25 }}>
          More Dispatches
        </span>
        <span className="feed-div-rule" />
      </div>
      {[0, 1, 2, 3, 4].map((i) => (
        <SkeletonEntry key={i} />
      ))}
    </div>
  );
}

// ─── Error ────────────────────────────────────────────────────────────────────

function ErrorState({ message }) {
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

// ─── Empty ────────────────────────────────────────────────────────────────────

function EmptyState({ search }) {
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

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);

  // First useEffect: fetch the list on mount
  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`DEV.to API error: ${res.status}`);
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase()) ||
      p.tag_list?.some((t) => t.toLowerCase().includes(search.toLowerCase())),
  );

  const visible = limit === "All" ? filtered : filtered.slice(0, limit);

  return (
    <div className="page">
      <Header total={posts.length} online={!loading && !error} />

      {!loading && !error && (
        <Toolbar
          search={search}
          onSearch={setSearch}
          limit={limit}
          onLimit={setLimit}
          visible={visible.length}
          total={filtered.length}
        />
      )}

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && visible.length === 0 && (
        <EmptyState search={search} />
      )}
      {!loading && !error && visible.length > 0 && <Feed posts={visible} />}
    </div>
  );
}
