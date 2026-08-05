import MovieCard from "./MovieCard";

export default function PopularMovies({ movies, onMovieClick }) {
    return (
        <div className="mt-10">
            <h2 className="mb-5 text-3xl font-bold text-white hover:text-blue-300 font-serif">
                Trending Now
            </h2>
            <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onMovieClick={onMovieClick}
                        clickValue="id"

                    />
                ))}
            </div>
        </div>
    );
}
