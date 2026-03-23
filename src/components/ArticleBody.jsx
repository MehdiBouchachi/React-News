import { useState, useEffect } from "react";
import { stripMarkdown, getFirstParagraphs } from "../helpers/utils.js";

// ─── ArticleBody ──────────────────────────────────────────────────────────────
// Fetches the full article body when mounted (i.e. when the user expands a post)

export default function ArticleBody({ postId, postUrl }) {
  const [body, setBody] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
