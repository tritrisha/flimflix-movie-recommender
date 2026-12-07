import MovieCard from "./MovieCard";

export default function PopularMovies({ movies, onMovieClick, status }) {
  return (
    <section className="film-section" aria-labelledby="trending-title" aria-busy={status === "loading"}>
      <h2 id="trending-title">Trending now</h2>
      {movies.length > 0 ? (
        <div className="film-grid">
          {movies.map((movie) => <MovieCard key={movie.id} movie={movie} onMovieClick={onMovieClick} clickValue="id" />)}
        </div>
      ) : (
        <p className="muted" role="status">
          {status === "loading" ? "Loading trending films…" : status === "error" ? "Trending films are temporarily unavailable." : "No trending films are available."}
        </p>
      )}
    </section>
  );
}
