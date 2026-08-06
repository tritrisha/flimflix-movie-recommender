"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import PopularMovies from "@/components/PopularMovie";
import MovieDetails from "@/components/MovieDet";
import RecommendationGrid from "@/components/RecomGrid";
import HeroBanner from "@/components/HeroBanner";
import { ArrowLeft, Dice6Icon,VideoIcon } from "lucide-react";
import VideoView from "@/components/VideoView";
import MoviePick from "@/components/MoviePick";
import {
  getMovie,
  getRecommendations,
  getMovies,
  getPopularMovies,
  getMovieById,
  getVideo
} from "@/service/api";

export default function Home() {
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [heroMovie, setHeroMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [showPick, setShowPick] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const movieTitles = await getMovies();
        setMovies(movieTitles);

        const popular = await getPopularMovies();
        setPopularMovies(popular);
        const randomMovie =popular[Math.floor(Math.random() * popular.length)];
        setHeroMovie(randomMovie);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);
  const loadMovie = async (title) => {
    try {
      setLoading(true);
      setError("");

      const movieData = await getMovie(title);
      const recData = await getRecommendations(title);

      setMovie(movieData);
      setSelectedMovie(movieData);
      setShowInfo(true);
      setRecommendations(recData);
    } catch (err) {
      console.error(err);
      setMovie(null);
      setRecommendations([]);
      setError("Movie not found.");
    } finally {
      setLoading(false);
    }
  };
  

  const handleSearch = (title) => {
    loadMovie(title);
  };
  const loadPopularMovie = async (id) => {
    try {
      setLoading(true);
      setError("");
      const movieData = await getMovieById(id);
      setMovie(movieData);
      setSelectedMovie(movieData);
      setShowInfo(true);
      try {
        const recData = await getRecommendations(movieData.title);
        console.log("Recommendations:", recData);
        setRecommendations(recData);
      } catch (err) {
        console.log("Recommendation Error:", err);
        setRecommendations([]);
      }

    } catch (err) {
      console.log("Movie Error:", err);
      setMovie(null);
      setRecommendations([]);
      setError("Failed to load movie.");
    } finally {
      setLoading(false);
    }
  };

  const goHome = () => {
      setMovie(null);
      setSelectedMovie(null);
      setShowInfo(false);
      setRecommendations([]);
      setError("");
  };

  return (
  <main className="min-h-screen bg-black text-white">
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-6">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h1
          onClick={goHome}
          className="flex cursor-pointer items-center gap-3 text-3xl md:text-5xl font-bold font-serif text-blue-300 hover:text-blue-600 transition">
          <VideoIcon size={40} />
          FlimFlix
        </h1>
        <div className="flex w-full md:w-auto items-center gap-3">
          <div className="flex-1 md:w-96">
            <SearchBar
              movies={movies}
              onSearch={handleSearch}/>
          </div>
          <button
            onClick={() => setShowPick(true)}
            className="rounded-lg bg-purple-700 p-3 text-white transition hover:bg-purple-600">
            <Dice6Icon size={24} />
          </button>
        </div>
      </div>
      <HeroBanner
        movie={selectedMovie || heroMovie}
        onInfoClick={loadPopularMovie}
        onVideoClick={async (id) => {
          const trailer = await getVideo(id);
          if (trailer?.key) {
            setTrailerKey(trailer.key);
          }
        }}
        getVideo={async (id) => {
          const trailer = await getVideo(id);
          return trailer?.key || null;
        }}
      />
      <VideoView
        tkey={trailerKey}
        onClose={() => setTrailerKey(null)}
      />
      {loading && (
        <div className="flex justify-center py-10">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-600 border-t-white"></div>
        </div>
      )}
      {!loading && error && (
        <p className="text-center text-lg text-red-500">
          {error}
        </p>
      )}
      {!loading && (
        <>
          {!movie && (
            <PopularMovies
              movies={popularMovies}
              onMovieClick={loadPopularMovie}/>
          )}
          {movie && (
            <>
              <button
                onClick={goHome}
                className="my-6 rounded-lg bg-gray-800 px-4 py-2 transition hover:bg-gray-700">
                <ArrowLeft />
              </button>
              {showInfo && (
                <MovieDetails movie={selectedMovie} />
              )}
              {recommendations.length > 0 ? (
                <RecommendationGrid
                  recommendations={recommendations}
                  onMovieClick={loadMovie}
                />
              ) : (
                <div className="mt-10 rounded-lg bg-gray-900 p-6 text-center text-gray-400">
                  Recommendations are not available for this movie in the current ML dataset.
                </div>
              )}
            </>
          )}
        </>
      )}
      <MoviePick
        open={showPick}
        onClose={() => setShowPick(false)}
        onSelectMovie={(movie) => {
          loadMovie(movie.title);
        }}
      />
    </div>
  </main>
)
}