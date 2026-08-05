"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import PopularMovies from "@/components/PopularMovie";
import MovieDetails from "@/components/MovieDet";
import RecommendationGrid from "@/components/RecomGrid";
import HeroBanner from "@/components/HeroBanner";
import { ArrowLeft, Dice1, Dice6, Dice6Icon, FileImage, VideoIcon, Videotape } from "lucide-react";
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
      <div className="mx-auto max-w-7xl px-6 py-8">

        <h1 onClick={goHome} className="flex align-center gap-4 mb-8 left-0 text-5xl font-bold font-serif text-blue-300 hover:text-blue-600">
          <VideoIcon size={45} /> FlimFlix
        </h1>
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

        <div className="absolute top-4 right-4 flex items-center gap-3 mr-7">
            <div className="w-96">
                <SearchBar
                    movies={movies}
                    onSearch={handleSearch}
                />
            </div>
            <button
                onClick={() => setShowPick(true)}
                className="rounded-lg bg-purple-700 px-5 py-3 text-white hover:bg-purple-300">
                <Dice6Icon size={29}/>
            </button>
        </div>


        {loading && (
          <div className="flex justify-center py-10">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-600 border-t-white"></div>
          </div>
        )}

        {!loading && error && (
          <p className="text-center text-red-500 text-lg">
            {error}
          </p>
        )}

        {!loading && (
          <>
            {!movie && (
              <PopularMovies
                movies={popularMovies}
                onMovieClick={loadPopularMovie}
              />
            )}

            {movie && (
              <>
                <button
                  onClick={goHome}
                  className="mb-6 rounded-lg bg-gray-800 px-4 py-2 transition hover:bg-gray-700"
                >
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
  );
}