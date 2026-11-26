import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "Unknown year";

  return (
    <Link to={`/movie/${movie.id}`} className="card">
      {movie.poster_url ? (
        <img src={movie.poster_url} alt={`Poster for ${movie.title}`} loading="lazy" />
      ) : (
        <div className="no-poster">{movie.title}</div>
      )}
      <div className="card-info">
        <h3>{movie.title}</h3>
        <p>
          {year}
          <span className="rating">★ {movie.vote_average.toFixed(1)}</span>
        </p>
      </div>
    </Link>
  );
}
