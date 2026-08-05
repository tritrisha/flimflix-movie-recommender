import MovieCard from "./MovieCard";

export default function RecommendationGrid({
  recommendations,
  onMovieClick,
}) {
  if (!recommendations.length) return null;

  return (
    <div className="mt-10">
      <h2 className="mb-6 text-3xl font-bold text-white hover:text-blue-300 font-serif">
        Similar Movies
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {recommendations.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onMovieClick={onMovieClick}
            clickValue="title"
          />
        ))}
      </div>
    </div>
  );
}