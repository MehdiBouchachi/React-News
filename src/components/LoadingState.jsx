// ─── LoadingState ─────────────────────────────────────────────────────────────
// Skeleton screen shown while the initial API request is in flight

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

export default function LoadingState() {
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
