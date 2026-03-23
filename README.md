# React Dispatch — Workshop Session 02

> **Hooks & API Integration** · A real-world React project built live in a 2–3 hour workshop session.

---

## What This Project Is

React Dispatch is a news-feed style app that pulls **real articles from the [DEV.to](https://dev.to) public API** and renders them in an editorial newspaper layout. Every title, author, tag, and paragraph you see was fetched over HTTP — no mock data, no hardcoded content.

It was built specifically to teach **React hooks and API integration** to beginners in a single workshop session, while looking and feeling like a real production app.

---

## What You Will Learn

| Concept                       | Where it appears                                                |
| ----------------------------- | --------------------------------------------------------------- |
| `useState`                    | Search input, limit filter, open/close toggle per entry         |
| `useEffect`                   | Fetching the article list on mount (`App.jsx`)                  |
| `useEffect` (second instance) | Fetching a single article body on demand (`ArticleBody.jsx`)    |
| `fetch()` + `async/await`     | Both `App.jsx` and `ArticleBody.jsx`                            |
| Loading state                 | `LoadingState.jsx` — skeleton screen while data is in flight    |
| Error state                   | `ErrorState.jsx` — shown if the API request fails               |
| Empty state                   | `EmptyState.jsx` — shown when search returns no results         |
| `map()`                       | `Feed.jsx` — renders the list of `PostEntry` components         |
| `filter()`                    | `App.jsx` — filters posts by search term and tag                |
| Props                         | Every component receives data from its parent                   |
| Conditional rendering         | `App.jsx` render block — four mutually exclusive states         |
| Component isolation           | `ArticleBody` manages its own loading/error state independently |

---

## Project Structure

```
react-dispatch/
├── index.html
├── index.css                          # All styles — CSS variables, layout, responsive
│
└── src/
    ├── main.jsx                       # Entry point (Vite default)
    ├── App.jsx                        # Root component — state, fetch, conditional render
    ├── constants.js                   # API_URL and LIMITS array
    ├── utils.js                       # stripMarkdown() and getFirstParagraphs()
    │
    └── components/
        ├── Header.jsx                 # Masthead, edition strip, 3-column info section
        ├── Toolbar.jsx                # Search input + show limit buttons
        ├── Feed.jsx                   # Splits posts: FeaturedPost + PostEntry list
        ├── FeaturedPost.jsx           # Hero card for the first post
        ├── PostEntry.jsx              # Numbered row for every other post
        ├── ArticleBody.jsx            # Fetches and renders full article body on expand
        ├── LoadingState.jsx           # Shimmer skeleton — shown during initial fetch
        ├── ErrorState.jsx             # Shown when the list fetch fails
        └── EmptyState.jsx             # Shown when search returns no matches
```

---

## Getting Started

### 1. Create a Vite + React project

```bash
npm create vite@latest react-dispatch -- --template react
cd react-dispatch
```

### 2. Replace the generated files

Copy the following into your project, replacing what Vite generated:

```
src/main.jsx        → keep as is (no changes needed)
src/App.jsx         → replace with the workshop version
src/constants.js    → new file
src/utils.js        → new file
src/components/     → new folder with all component files
index.css           → replace with the workshop version
```

Delete `src/App.css` and `src/assets/` — they are not used.

### 3. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## The API

This project uses the **DEV.to public API** — no authentication, no API key required.

| Endpoint                                        | Used in           | Purpose                                        |
| ----------------------------------------------- | ----------------- | ---------------------------------------------- |
| `GET /api/articles?tag=react&per_page=24&top=1` | `App.jsx`         | Fetches the list of top React articles         |
| `GET /api/articles/:id`                         | `ArticleBody.jsx` | Fetches the full body of one article on demand |

The second endpoint is only called **when a user clicks to expand a post**. This means the app makes one request on load, then one additional request per article the user opens — never all at once.

---

## How the Data Flows

```
App (useEffect on mount)
  └── fetch(API_URL)
        └── setPosts(data)
              └── filtered = posts.filter(...)
                    └── visible = filtered.slice(0, limit)
                          └── <Feed posts={visible} />
                                ├── <FeaturedPost post={first} />
                                │     └── <ArticleBody postId={post.id} />  ← fetches on expand
                                └── posts.map → <PostEntry post={p} />
                                                  └── <ArticleBody postId={p.id} />  ← fetches on expand
```

---

## Key Teaching Moments

### 1. State in App.jsx

```jsx
const [posts, setPosts] = useState([]); // the fetched data
const [loading, setLoading] = useState(true); // is the request in flight?
const [error, setError] = useState(null); // did the request fail?
const [search, setSearch] = useState(""); // controlled search input
const [limit, setLimit] = useState(6); // how many posts to show
```

Five pieces of state, each with a single clear purpose.

### 2. useEffect on mount

```jsx
useEffect(() => {
  async function fetchPosts() {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // always runs, success or failure
    }
  }
  fetchPosts();
}, []); // ← empty array = run once when the component mounts
```

### 3. Conditional rendering

```jsx
{
  loading && <LoadingState />;
}
{
  error && <ErrorState message={error} />;
}
{
  !loading && !error && visible.length === 0 && <EmptyState search={search} />;
}
{
  !loading && !error && visible.length > 0 && <Feed posts={visible} />;
}
```

Each line represents exactly one state of the world. Only one renders at a time.

### 4. useEffect inside a child component

`ArticleBody.jsx` has its own `useEffect` that fires when the component mounts — which only happens when the user opens an entry. This teaches **component-level state isolation**: each article manages its own loading, error, and body state independently.

```jsx
// This component only mounts when the user expands a post
// So this fetch only runs at that moment — not 24 times on page load
useEffect(() => {
  async function fetchBody() { ... }
  fetchBody();
}, [postId]);
```

---

## Responsive Breakpoints

| Breakpoint       | Target                          |
| ---------------- | ------------------------------- |
| `≥ 1024px`       | Desktop                         |
| `768px – 1023px` | Tablet landscape                |
| `600px – 767px`  | Tablet portrait                 |
| `400px – 599px`  | Large phones (iPhone 6–14)      |
| `360px – 399px`  | Average Android phones          |
| `≤ 359px`        | Small phones including iPhone 4 |

---

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build for production                 |
| `npm run preview` | Preview the production build locally |

---

## Dependencies

This project has **zero npm dependencies beyond React itself**. No UI library, no CSS framework, no icon pack, no HTTP client. Everything is built with:

- React 18
- Pure CSS (custom properties, flexbox, grid)
- Native `fetch()` API

---

## Notes for the Instructor

- The `index.css` file uses CSS custom properties (`--red`, `--ink`, `--paper`, etc.) throughout. A good exercise is to ask students to change `--paper` or `--red` in `:root` and watch the entire UI update.
- The `stripMarkdown()` utility in `utils.js` is a great discussion point — it's a real-world use of `.replace()` with regex, string methods, and chaining.
- `ArticleBody` is intentionally a self-contained component with its own state and effect. Point it out explicitly — it shows that any component can fetch its own data, not just the root.
- The empty `[]` dependency array in both `useEffect` calls is worth spending time on. Ask students: _what happens if we remove it?_

---

_Built for the React Fundamentals Workshop — Session 02: Hooks & API Integration._
