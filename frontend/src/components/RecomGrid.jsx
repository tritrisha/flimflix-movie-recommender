import MovieCard from "./MovieCard";

export default function RecommendationGrid({ recommendations, onMovieClick }) {
  return (
    <section className="film-section" aria-labelledby="similar-title">
      <h2 id="similar-title">Similar films</h2>
      <div className="film-grid">
        {recommendations.map((movie) => <MovieCard key={movie.id} movie={movie} onMovieClick={onMovieClick} />)}
      </div>
    </section>
  );
}
