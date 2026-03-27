import { useState } from "react";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Feed from "./components/Feed.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";
import EmptyState from "./components/EmptyState.jsx";

import { usePosts } from "./hooks/usePosts.js";

// ─── App

export default function App() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);

  const { posts, error, isLoading } = usePosts();

  const filtered = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description?.toLowerCase().includes(search.toLowerCase()) ||
      post.tag_list?.some((tag) =>
        tag.toLowerCase().includes(search.toLowerCase()),
      ),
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
