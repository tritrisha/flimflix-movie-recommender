"use client";

import { useEffect, useRef, useState } from "react";
import { Dices, X } from "lucide-react";
import { getRandomMovie } from "@/service/api";

const moods = ["Happy", "Romantic", "Excited", "Scary", "Mind Blown"];
const genres = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", "Romance", "Sci-Fi", "Thriller", "Animation"];

export default function MoviePick({ open, onClose, onSelectMovie }) {
  const dialog = useRef(null);
  const [mood, setMood] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, [open]);

  function dismiss() {
    setLoading(false);
    setError("");
    onClose();
  }

  async function handlePick(event) {
    event.preventDefault();
    const element = dialog.current;
    setLoading(true);
    setError("");
    try {
      const movie = await getRandomMovie(mood, genre);
      if (!movie?.title) throw new Error("No matching film");
      if (dialog.current !== element || !element.open) return;
      onSelectMovie(movie);
      dismiss();
    } catch {
      if (dialog.current !== element || !element.open) return;
      setError("Couldn’t find a film for those choices. Try another mood or genre.");
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <dialog ref={dialog} className="dialog picker-dialog" onCancel={dismiss} aria-labelledby="picker-title">
      <form onSubmit={handlePick}>
        <button type="button" className="icon-button dialog-close" onClick={dismiss} aria-label="Close movie picker">
          <X size={20} aria-hidden="true" />
        </button>
        <h2 id="picker-title">Surprise me</h2>
        <p className="muted">Pick a mood or genre and we’ll find a film for you.</p>
        <label>
          Mood
          <select name="mood" value={mood} onChange={(event) => setMood(event.target.value)}>
            <option value="">Any mood</option>
            {moods.map((mood) => <option key={mood}>{mood}</option>)}
          </select>
        </label>
        <label>
          Genre
          <select name="genre" value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="">Any genre</option>
            {genres.map((genre) => <option key={genre}>{genre}</option>)}
          </select>
        </label>
        {error && <p role="alert" className="muted">{error}</p>}
        <button className="button button-primary pick-submit" disabled={loading}>
          <Dices size={17} aria-hidden="true" /> {loading ? "Finding a film…" : "Pick a film"}
        </button>
      </form>
    </dialog>
  );
}
