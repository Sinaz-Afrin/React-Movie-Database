import { useParams, useNavigate, useLocation } from "react-router-dom";
import { TAMIL_MOVIES, GENRES } from "../data/movies.js";
import NotFound from "./NotFound.jsx";

function formatRuntime(minutes) {
  if (!minutes) return null;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export default function MovieDetails() {
  const { id } = useParams(); // the :id from /movie/:id
  const navigate = useNavigate();
  const location = useLocation();

  const movie = TAMIL_MOVIES.find((item) => item.id === id);

  // If the user arrived from another page, go back to it (keeps their search).
  // If they opened this link directly, there is nothing to go back to.
  function goBack() {
    if (location.key === "default") navigate("/");
    else navigate(-1);
  }

  if (!movie) return <NotFound />;

  const cast = movie.cast;
  const details = [
    movie.release_date && movie.release_date.slice(0, 4),
    formatRuntime(movie.runtime),
  ].filter(Boolean);
  const genres = GENRES.filter((genre) => movie.genre_ids.includes(genre.id));

  return (
    <article>
      <button className="btn" onClick={goBack}>
        Back
      </button>

      <section className="hero">
        <div className="hero-overlay">
          {movie.poster_url ? (
            <img className="hero-poster" src={movie.poster_url} alt={`Poster for ${movie.title}`} />
          ) : (
            <div className="hero-poster no-poster">{movie.title}</div>
          )}

          <div className="hero-text">
            <h1>{movie.title}</h1>
            {movie.tagline && <p className="tagline">{movie.tagline}</p>}
            <p className="meta">
              <span className="rating">★ {movie.vote_average.toFixed(1)}</span>
              {details.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
            <ul className="genres">
              {genres.map((genre) => (
                <li key={genre.id}>{genre.name}</li>
              ))}
            </ul>
            <h2>Synopsis</h2>
            <p>{movie.overview || "No synopsis is available for this movie."}</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="heading">Cast</h2>
        {cast.length === 0 ? (
          <p className="status">No cast information is available.</p>
        ) : (
          <ul className="cast">
            {cast.map((person) => (
              <li key={person.id}>
                <div className="no-poster">Cast</div>
                <strong>{person.name}</strong>
                <span>{person.character}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
