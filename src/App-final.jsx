import { useState, useEffect } from "react";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Feed from "./components/Feed.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";
import EmptyState from "./components/EmptyState.jsx";

import { API_URL } from "./helpers/constants.js";

// ─── App

export default function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`DEV.to API error: ${res.status}`);
        const data = await res.json();
        await new Promise((resolve) => setTimeout(resolve, 5000));
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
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
  const total = posts.length;
  const online = !isLoading && !error;
  const visibleCount = visible.length;
  const filteredCount = filtered.length;
  return (
    <div className="page">
      <Header total={total} online={online} />

      {!isLoading && !error && (
        <Toolbar
          search={search}
          onSearch={setSearch}
          limit={limit}
          onLimit={setLimit}
          visible={visibleCount}
          total={filteredCount}
        />
      )}

      {isLoading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!isLoading && !error && visibleCount === 0 && (
        <EmptyState search={search} />
      )}
      {!isLoading && !error && visibleCount > 0 && <Feed posts={visible} />}
    </div>
  );
}
