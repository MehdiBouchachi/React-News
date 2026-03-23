import { useState } from "react";
import ArticleBody from "./ArticleBody.jsx";

// ─── PostEntry ────────────────────────────────────────────────────────────────
// A single row in the feed list (all posts except the first)

export default function PostEntry({ post, index }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`entry ${open ? "entry--open" : ""}`}>
      {/* Number column */}
      <div className="entry-index">
        <span className="entry-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="entry-vline" />
      </div>

      {/* Content column */}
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

        {/* ArticleBody mounts only when open → triggers the fetch */}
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
