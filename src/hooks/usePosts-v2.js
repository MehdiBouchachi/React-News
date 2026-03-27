import { useEffect, useState } from "react";
import { API_URL } from "../helpers/constants";

export function usePosts() {
  const [posts, setPosts] = useState([]);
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

  return { posts, isLoading, error };
}
