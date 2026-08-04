"use client";

import { useState } from "react";

export default function SearchBar({ movies, onSearch }) {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    onSearch(search);
  };
  return (
    <div className="relative w-full">
        <form onSubmit={handleSubmit} className="flex gap-3">
        <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(e) => {
                const value = e.target.value;
                setSearch(value);
                if (!value.trim()) {
                    setSuggestions([]);
                    return;
                }
                const filtered = movies
                    .filter(movie =>
                        movie.toLowerCase().includes(value.toLowerCase())
                    )
                    .slice(0, 5);
                setSuggestions(filtered);
            }}
            className="flex-1 rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-white outline-none"/>
        {suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl bg-slate-800 shadow-2xl border border-slate-700 overflow-hidden">
                {suggestions.map((movie) => (
                <div
                    key={movie}
                    onClick={() => {
                    setSearch(movie);
                    setSuggestions([]);
                    onSearch(movie);
                    }}
                    className="cursor-pointer px-4 py-3 hover:bg-slate-700 transition">
                    {movie}
                </div>
                ))}
            </div>
            )}
        <button
            type="submit" className=" font-sans rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-300">
            Search
        </button>
        </form>
    </div>
  );
}