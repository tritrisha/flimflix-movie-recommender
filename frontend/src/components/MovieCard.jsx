import { Film, Star } from "lucide-react";

export default function MovieCard({ movie, onMovieClick, clickValue = "title" }) {
  return (
    <button className="movie-card" onClick={() => onMovieClick(movie[clickValue])}>
      <span className="poster">
        <Film size={28} aria-hidden="true" />
        {movie.poster && (
          // eslint-disable-next-line @next/next/no-img-element -- TMDB artwork URLs come from the configured API.
          <img src={movie.poster} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />
        )}
      </span>
      <span className="card-title">{movie.title}</span>
      <span className="card-meta">
        {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
        {movie.rating > 0 && <span className="rating"><Star size={13} aria-hidden="true" /> {movie.rating.toFixed(1)}</span>}
      </span>
    </button>
  );
}
