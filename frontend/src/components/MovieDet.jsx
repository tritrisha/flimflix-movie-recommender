import { Play, Star } from "lucide-react";

export default function MovieDetails({ movie, onTrailer, trailerError }) {
  return (
    <section className="movie-detail" aria-labelledby="movie-title">
      {movie.poster && (
        // eslint-disable-next-line @next/next/no-img-element -- TMDB artwork URLs come from the configured API.
        <img className="detail-poster" src={movie.poster} alt="" onError={(event) => { event.currentTarget.hidden = true; }} />
      )}
      <div className="detail-copy">
        <h1 id="movie-title">{movie.title}</h1>
        <div className="detail-meta">
          {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
          {movie.rating > 0 && <span className="rating"><Star size={15} aria-hidden="true" /> {movie.rating.toFixed(1)}</span>}
          {movie.genres?.length > 0 && <span>{movie.genres.join(" · ")}</span>}
        </div>
        {movie.overview && <p>{movie.overview}</p>}
        <button className="button button-primary" onClick={() => onTrailer(movie)}>
          <Play size={15} aria-hidden="true" /> Watch trailer
        </button>
        {trailerError && <p className="trailer-error" role="status">{trailerError}</p>}
      </div>
    </section>
  );
}
