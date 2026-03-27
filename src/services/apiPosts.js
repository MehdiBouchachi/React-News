import { API_URL } from "../helpers/constants";

export async function getPosts() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(`DEV.to API error: ${res.status}`);
  }

  const data = await res.json();
  return data;
}
