import { useSearchParams } from "react-router-dom";
import { GENRES, TAMIL_MOVIES } from "../data/movies.js";
import SearchBar from "../components/SearchBar.jsx";
import GenreFilter from "../components/GenreFilter.jsx";
import MovieCard from "../components/MovieCard.jsx";

const PAGE_SIZE = 6;

export default function Home() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const genre = params.get("genre") || "";
  const requestedPage = Number(params.get("page")) || 1;

  function updateParams(changes) {
    const next = { ...Object.fromEntries(params), ...changes };
    Object.keys(next).forEach((key) => {
      if (!next[key]) delete next[key];
    });
    setParams(next);
  }

  const genreName = GENRES.find((item) => item.id === genre)?.name;
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const results = TAMIL_MOVIES.filter((movie) => {
    const matchesQuery =
      !normalizedQuery ||
      `${movie.title} ${movie.overview}`.toLocaleLowerCase().includes(normalizedQuery);
    const matchesGenre = !genre || movie.genre_ids.includes(genre);
    return matchesQuery && matchesGenre;
  }).sort((a, b) => b.release_date.localeCompare(a.release_date));
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const visibleMovies = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  let heading = "Tamil movie collection";
  if (query) heading = `Results for "${query}"`;
  else if (genreName) heading = genreName;

  return (
    <>
      <div className="toolbar">
        <SearchBar
          initialValue={query}
          onSearch={(text) => updateParams({ q: text, page: "" })}
        />
        <GenreFilter
          genres={GENRES}
          value={genre}
          onChange={(id) => updateParams({ genre: id, page: "" })}
        />
      </div>

      <h1 className="heading">{heading}</h1>
      <p className="collection-note">
        Demo data only — search and filters run entirely in your browser.
      </p>
      {results.length === 0 && (
        <p className="status">
          No movies found. Try a different title or choose another genre.
        </p>
      )}

      <div className="grid">
        {visibleMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Pagination">
          <button
            className="btn"
            disabled={page <= 1}
            onClick={() => updateParams({ page: page > 2 ? page - 1 : "" })}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            className="btn"
            disabled={page >= totalPages}
            onClick={() => updateParams({ page: page + 1 })}
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
