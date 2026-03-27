import { useEffect, useState } from "react";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Feed from "./components/Feed.jsx";
import EmptyState from "./components/EmptyState.jsx";
import { API_URL } from "./helpers/constants.js";
import LoadingState from "./components/LoadingState.jsx";
import ErrorState from "./components/ErrorState.jsx";

// ─── App (Clean / No Fetching)

export default function App() {
  // eslint-disable-next-line no-unused-vars
  const [posts, setPosts] = useState([]); // later comes from usePosts
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(API_URL); // pending , error , success
        if (!res.ok) {
          throw new Error(`DEV.to API error: ${res.status}`);
        }

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message || "Something went wrong while fetching posts.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);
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

      {isLoading && <LoadingState />}
      {error && <ErrorState />}
      {!isLoading && !error && visible.length === 0 && (
        <EmptyState search={search} />
      )}
      {visible.length > 0 && <Feed posts={visible} />}
    </div>
  );
}
