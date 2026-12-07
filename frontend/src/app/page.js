"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Dices, Film, Moon, Sun } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PopularMovies from "@/components/PopularMovie";
import MovieDetails from "@/components/MovieDet";
import RecommendationGrid from "@/components/RecomGrid";
import HeroBanner from "@/components/HeroBanner";
import VideoView from "@/components/VideoView";
import MoviePick from "@/components/MoviePick";
import { getMovie, getRecommendations, getMovies, getPopularMovies, getMovieById, getVideo } from "@/service/api";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("flimflix-theme", theme);
  } catch {}
}

export default function Home() {
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [movies, setMovies] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState("loading");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [trailerError, setTrailerError] = useState("");
  const [trailer, setTrailer] = useState(null);
  const [showPick, setShowPick] = useState(false);
  const request = useRef(0);
  const trailerRequest = useRef(0);
  const content = useRef(null);
  const heroMovie = popularMovies.find((entry) => entry.backdrop) ?? popularMovies[0];

  useEffect(() => {
    let active = true;
    getMovies().then((titles) => {
      if (active) setMovies(titles);
    }).catch(() => {});
    getPopularMovies().then((popular) => {
      if (!active) return;
      setPopularMovies(popular);
      setCatalogStatus("ready");
    }).catch(() => {
      if (active) setCatalogStatus("error");
    });
    return () => { active = false; };
  }, []);

  async function loadMovie(fetchMovie, errorMessage) {
    const current = ++request.current;
    trailerRequest.current++;
    setLoading(true);
    setError("");
    setTrailerError("");
    try {
      const result = await fetchMovie();
      if (!result?.title) throw new Error("Missing movie details");
      const similar = await getRecommendations(result.title).catch(() => []);
      if (current !== request.current) return;
      setMovie(result);
      setRecommendations(similar);
      requestAnimationFrame(() => {
        if (current !== request.current) return;
        content.current?.focus({ preventScroll: true });
        content.current?.scrollIntoView({ block: "start" });
      });
    } catch {
      if (current === request.current) setError(errorMessage);
    } finally {
      if (current === request.current) setLoading(false);
    }
  }

  const loadTitle = (title) => loadMovie(() => getMovie(title), "Couldn’t find that movie. Try another title.");
  const loadId = (id) => loadMovie(() => getMovieById(id), "Couldn’t load this movie. Please try again.");

  function goHome() {
    request.current++;
    trailerRequest.current++;
    setMovie(null);
    setRecommendations([]);
    setLoading(false);
    setError("");
    setTrailerError("");
    window.scrollTo(0, 0);
  }

  async function playTrailer(selected) {
    const current = ++trailerRequest.current;
    setTrailerError("");
    try {
      const video = await getVideo(selected.id);
      if (current !== trailerRequest.current) return;
      if (!video?.key) throw new Error("Missing trailer");
      setTrailer({ key: video.key, title: selected.title });
    } catch {
      if (current === trailerRequest.current) setTrailerError("A trailer is currently unavailable for this movie.");
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <button className="wordmark" onClick={goHome} aria-label="FlimFlix home">
            <span className="brand-icon"><Film size={17} aria-hidden="true" /></span>
            FlimFlix<span className="wordmark-dot">.</span>
          </button>
          <SearchBar movies={movies} onSearch={loadTitle} />
          <div className="header-actions">
            <button className="button button-picker" onClick={() => setShowPick(true)}>
              <Dices size={17} aria-hidden="true" /> Surprise me
            </button>
            <button className="button theme-toggle" onClick={toggleTheme}>
              <span className="theme-dark-action">
                <Moon size={17} aria-hidden="true" />
                <span className="sr-only">Switch to dark theme</span>
              </span>
              <span className="theme-light-action">
                <Sun size={17} aria-hidden="true" />
                <span className="sr-only">Switch to light theme</span>
              </span>
            </button>
          </div>
        </div>
      </header>
      <main className="shell main-content">
        <div className="feedback" aria-live="polite">
          {loading && <p>Loading movie…</p>}
          {error && <p>{error}</p>}
        </div>
        {movie ? (
          <div className="movie-view" ref={content} tabIndex={-1}>
            <button className="back-link" onClick={goHome}>
              <ArrowLeft size={16} aria-hidden="true" /> Back to discover
            </button>
            <MovieDetails movie={movie} onTrailer={playTrailer} trailerError={trailerError} />
            {recommendations.length ? (
              <RecommendationGrid recommendations={recommendations} onMovieClick={loadTitle} />
            ) : (
              <section className="film-section">
                <h2>Similar films</h2>
                <p className="muted">No recommendations are available for this film yet.</p>
              </section>
            )}
          </div>
        ) : (
          <>
            <div className="intro">
              <h1>Find your next <em>favorite.</em></h1>
              <p>Search for a film you love to discover what to watch next.</p>
            </div>
            {heroMovie && <HeroBanner key={heroMovie.id} movie={heroMovie} previewPaused={Boolean(trailer) || showPick} onInfoClick={loadId} onVideoClick={playTrailer} trailerError={trailerError} />}
            <PopularMovies movies={popularMovies} onMovieClick={loadId} status={catalogStatus} />
          </>
        )}
      </main>
      {trailer && <VideoView trailer={trailer} onClose={() => setTrailer(null)} />}
      <MoviePick open={showPick} onClose={() => setShowPick(false)} onSelectMovie={({ title }) => loadTitle(title)} />
    </>
  );
}
