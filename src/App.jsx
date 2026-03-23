import { useState, useEffect } from "react";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Feed from "./components/Feed.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";
import EmptyState from "./components/EmptyState.jsx";

import { API_URL } from "./helpers/constants.js";

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);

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
