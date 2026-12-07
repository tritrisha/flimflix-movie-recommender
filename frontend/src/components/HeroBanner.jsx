import { useEffect, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { getVideo } from "@/service/api";

export default function HeroBanner({ movie, onInfoClick, onVideoClick, trailerError, previewPaused }) {
  const [hovering, setHovering] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    if (!hovering || previewPaused || trailerKey) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const video = await getVideo(movie.id);
        if (active && video?.key) setTrailerKey(video.key);
      } catch {
        // Keep the backdrop visible if the preview cannot be loaded.
      }
    }, 1000);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [hovering, movie.id, previewPaused, trailerKey]);

  const showPreview = hovering && trailerKey && !previewPaused;

  return (
    <section
      className="feature"
      aria-labelledby="feature-title"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setHovering(true);
        }
      }}
      onPointerLeave={() => setHovering(false)}
    >
      {movie.backdrop && (
        // eslint-disable-next-line @next/next/no-img-element -- TMDB artwork URLs come from the configured API.
        <img className="feature-art" src={movie.backdrop} alt="" fetchPriority="high" />
      )}
      {showPreview && (
        <div className="feature-preview" aria-hidden="true">
          <iframe
            title={movie.title + " muted trailer preview"}
            tabIndex={-1}
            src={`https://www.youtube.com/embed/${encodeURIComponent(trailerKey)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${encodeURIComponent(trailerKey)}&playsinline=1`}
            allow="autoplay"
          />
        </div>
      )}
      <div className="feature-content">
        <p className="eyebrow">In the spotlight</p>
        <h2 id="feature-title">{movie.title}</h2>
        {movie.release_date && <p className="feature-year">{movie.release_date.slice(0, 4)}</p>}
        {movie.overview && <p className="feature-overview">{movie.overview}</p>}
        <div className="feature-actions">
          <button className="button button-light" onClick={() => onInfoClick(movie.id)}>
            View film <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <button className="button button-ghost" onClick={() => {
            setHovering(false);
            onVideoClick(movie);
          }}>
            <Play size={15} aria-hidden="true" /> Trailer
          </button>
        </div>
        {trailerError && <p className="trailer-error" role="status">{trailerError}</p>}
      </div>
    </section>
  );
}
