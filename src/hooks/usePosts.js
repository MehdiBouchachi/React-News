import { useEffect, useState } from "react";
import { getPosts } from "../services/apiPosts";

// final custom hook! // production custom hook! // reusable custom hook!s
export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getPosts();
        setPosts(data);
      } catch (err) {
        setError(err.message || "Something went wrong while fetching posts.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return { posts, isLoading, error };
}
