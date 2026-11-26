# Tamil Cinema

A small, offline-friendly movie browser built with React and React Router. It includes a demo collection of Tamil films with local search, genre filters, pagination, and detail pages. It does not call TMDB or require an API key.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Demo data

The sample records are in `src/data/movies.js`. Add or edit movies there; each record includes an ID, title, poster URL, release date, runtime, demo rating, synopsis, genre IDs, and a short cast list. Replace each `poster_url` with your own image link. Update `GENRES` in the same file when adding a new genre.

The ratings and descriptions are sample app data, not live or authoritative ratings. The poster URLs are replaceable placeholders; cast photos are not included.

## Routes

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Home | Search, genre filter, and pagination via URL query parameters |
| `/movie/:id` | Movie details | Looks up the selected record in the local dataset |
| `*` | Not found | Catch-all for unknown URLs |

## Project structure

```text
src/
  data/movies.js            Local Tamil movie collection and genres
  App.jsx                   Header, routes, and footer
  pages/Home.jsx            Search, genre filter, and results
  pages/MovieDetails.jsx    Details rendered from local data
  components/               Shared UI components
```

## Concepts to practice

- React Router routes, URL parameters, and query strings
- Filtering and paginating an in-memory dataset
- Keeping browse state in the URL so results are shareable
- Reusable React components and responsive CSS
