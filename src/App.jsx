import { useState } from "react";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Feed from "./components/Feed.jsx";
import EmptyState from "./components/EmptyState.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";
import { usePosts } from "./hooks/usePosts.js";

// ─── App (Clean / No Fetching)

export default function App() {
  // final version of App with usePosts hook
  const { posts, isLoading, error } = usePosts();
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);

  // loading; error; and posts come from API
  // ─── Filtering
  const filtered = posts.filter(
    (post) =>
      post.title?.toLowerCase().includes(search.toLowerCase()) ||
      post.description?.toLowerCase().includes(search.toLowerCase()) ||
      post.tag_list?.some((tag) =>
        tag.toLowerCase().includes(search.toLowerCase()),
      ),
  );

  // ─── Pagination / Limit
  const visible = limit === "All" ? filtered : filtered.slice(0, limit);

  return (
    <div className="page">
      <Header total={posts.length} online={true} />

      <Toolbar
        search={search}
        onSearch={setSearch}
        limit={limit}
        onLimit={setLimit}
        visible={visible.length}
        total={filtered.length}
      />
      {
        {
          /* Loading , Empty, Error , Success */
        }
      }
      {isLoading && <LoadingState />}
      {error && <ErrorState />}
      {!isLoading && !error && visible.length === 0 && (
        <EmptyState search={search} />
      )}
      {visible.length > 0 && <Feed posts={visible} />}
    </div>
  );
}
