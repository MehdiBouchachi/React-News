import { useEffect, useState } from "react";
import { API_URL } from "../helpers/constants.js";

// ─── Custom Hook

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch(API_URL);

        if (!res.ok) {
          throw new Error(`DEV.to API error: ${res.status}`);
        }

        const data = await res.json();

        await new Promise((resolve) => setTimeout(resolve, 100));

        if (!ignore) {
          setPosts(data);
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error.message || "Something went wrong while fetching posts.",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      ignore = true;
    };
  }, []);

  return { posts, error, isLoading };
}
