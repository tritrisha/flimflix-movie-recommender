
export default function MovieDetails({ movie }) {
  if (!movie) return null;
  return (
    <div className="mt-1 flex flex-col gap-8 rounded-xl bg-slate-900 p-6 text-white shadow-lg md:flex-row">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-60 rounded-lg object-cover"
      />
      <div className="flex-1">
        <h1 className="text-4xl font-bold">
          {movie.title}
        </h1>
        <p className="mt-3 text-yellow-400">
          ⭐ {movie.rating}
        </p>
        <p className="text-yellow-400">
          {movie.genres?.join(" • ") || "Movie not found"}
        </p>
        <p className="mt-6 leading-7 text-gray-300 text-lg text-align: center">
          {movie.overview}
        </p>
      </div>
    </div>
  );
}