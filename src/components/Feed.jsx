import FeaturedPost from "./FeaturedPost.jsx";
import PostEntry from "./PostEntry.jsx";

// ─── Feed ─────────────────────────────────────────────────────────────────────
// Renders the full list: hero card + numbered entries

export default function Feed({ posts }) {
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
