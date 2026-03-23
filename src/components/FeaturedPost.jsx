import { useState } from "react";
import ArticleBody from "./ArticleBody.jsx";

// ─── FeaturedPost ─────────────────────────────────────────────────────────────
// Hero card for the first post in the feed

export default function FeaturedPost({ post }) {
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

      {/* ArticleBody mounts only when open → triggers the fetch */}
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
