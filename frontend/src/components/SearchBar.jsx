"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

export default function SearchBar({ movies, onSearch }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const query = search.trim();
  const suggestions = expanded && query
    ? movies.filter((movie) => movie.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];

  function submit(title) {
    if (!title) return;
    setSearch(title);
    setExpanded(false);
    onSearch(title);
  }

  return (
    <form
      className="movie-search"
      role="search"
      onSubmit={(event) => { event.preventDefault(); submit(query); }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}
    >
      <div className="search-field">
        <Search size={17} aria-hidden="true" />
        <input
          type="search"
          aria-label="Search movie titles"
          placeholder="Search a movie"
          autoComplete="off"
          value={search}
          onFocus={() => setExpanded(true)}
          onChange={(event) => { setSearch(event.target.value); setExpanded(true); }}
        />
        <button type="submit" aria-label="Search"><ArrowRight size={17} aria-hidden="true" /></button>
      </div>
      {suggestions.length > 0 && (
        <ul className="suggestions" aria-label="Suggested movies">
          {suggestions.map((movie) => (
            <li key={movie}><button type="button" onClick={() => submit(movie)}>{movie}</button></li>
          ))}
        </ul>
      )}
    </form>
  );
}
