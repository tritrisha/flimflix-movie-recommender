export default function MovieCard({ movie, onMovieClick, clickValue = "title" }) {
    return (
        <div
            onClick={() =>onMovieClick(clickValue === "id" ? movie.id : movie.title)}
            className="flex gap-5 overflow-x-auto scroll-smooth group relative min-w-45 cursor-pointer transition duration-300 hover:scale-110 hover:shadow-2xl hover:z-20"
        >
            <img
                src={movie.poster}
                alt={movie.title}
                className="h-67.5 w-45 rounded-lg object-cover"
            />
            <div className="absolute inset-0 rounded-lg bg-black/0 transition group-hover:bg-black/50"/>
            <div className="absolute bottom-3 left-3 opacity-0 transition group-hover:opacity-100">
                <h3 className="font-semibold text-white">
                    {movie.title}
                </h3>
                <p className="text-sm text-yellow-400">
                    ⭐ {movie.rating}
                </p>
            </div>

        </div>
    );
}