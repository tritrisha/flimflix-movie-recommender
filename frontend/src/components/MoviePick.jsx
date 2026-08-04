"use client";

import { useState } from "react";
import { X, Dices } from "lucide-react";
import { getRandomMovie } from "@/service/api";

export default function MoviePick({ open, onClose, onSelectMovie }) {
    const [mood, setMood] = useState("");
    const [genre, setGenre] = useState("");
    const [rating, setRating] = useState(7);
    const [loading, setLoading] = useState(false);
    const [rolling, setRolling] = useState(false);
    const [displayMovie, setDisplayMovie] = useState("");

    if (!open) return null;
    const handlePick = async () => {
    try {
        setLoading(true);
        setRolling(true);
        const interval = setInterval(() => {
        const fakeMovies = [
            "Avatar",
            "Inception",
            "Interstellar",
            "The Dark Knight",
            "Dune",
            "Oppenheimer",
            "Joker",
            "Spider-Man",
        ];

        const random =
            fakeMovies[Math.floor(Math.random() * fakeMovies.length)];

        setDisplayMovie(random);
        }, 100);
        console.log("Before API");
        const movie = await getRandomMovie(mood,genre,rating );
        console.log("After API", movie);
        setTimeout(() => {
        clearInterval(interval);

        setDisplayMovie(movie.title);

        setTimeout(() => {
            onSelectMovie(movie);
            onClose();
            setRolling(false);
        }, 1200);
        }, 2000);
    } catch (err) {
        console.log(err);
    } finally {
        setLoading(false);
    }
    };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[#161616] p-8 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-3xl font-bold text-white">
            <Dices />
            Movie Picker
          </h2>

          <button onClick={onClose}>
            <X className="text-white" />
          </button>
        </div>

        <div className="mb-5">
          <label className="mb-2 block text-gray-300">
            Mood
          </label>

          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full rounded-lg bg-gray-800 p-3 text-white"
          >
            <option value="">Any Mood</option>
            <option>Happy</option>
            <option>Romantic</option>
            <option>Excited</option>
            <option>Scary</option>
            <option>Mind Blown</option>
          </select>
        </div>

        <div className="mb-5">
          <label className="mb-2 block text-gray-300">
            Genre
          </label>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="w-full rounded-lg bg-gray-800 p-3 text-white">
            <option value="">Any Genre</option>
            <option>Action</option>
            <option>Adventure</option>
            <option>Comedy</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Horror</option>
            <option>Romance</option>
            <option>Sci-Fi</option>
            <option>Thriller</option>
            <option>Animation</option>
          </select>
        </div>


        {rolling && (
            <div className="mb-8 rounded-xl bg-black/40 p-8 text-center">
                <h2 className="text-xl text-gray-400">
                Picking your movie...
                </h2>

                <p className="mt-4 text-4xl font-bold text-yellow-400">
                {displayMovie}
                </p>
            </div>
            )}

        <button
          onClick={handlePick}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-yellow-500 py-4 text-lg font-bold text-black transition hover:bg-yellow-400 disabled:opacity-60">
          <Dices />
          {loading ? "Finding Movie..." : "Pick My Movie"}
        </button>
      </div>
    </div>
  );
}