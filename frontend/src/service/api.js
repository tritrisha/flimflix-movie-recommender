import axios from "axios";

const api = axios.create({
  baseURL:  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000",
});

export const getMovie = async (title) => {
  const response = await api.get(`/moviefromid/${encodeURIComponent(title)}`);
  return response.data;
};

export const getRecommendations = async (title) => {
  const response = await api.get(`/recommend/${encodeURIComponent(title)}`);
  return response.data;
};

export const getMovies = async () => {
  const response = await api.get("/movies");
  return response.data;
};

export const getPopularMovies = async () => {
    const response = await api.get("/popular");
    return response.data;
};

export const getMovieById = async (id) => {
  const response = await api.get(`/movie/${id}`);
  return response.data;
};

export const getVideo = async (id) =>{
  const response = await api.get(`/video/${id}`);
  return response.data;
};

export const getRandomMovie = async (mood,genre) => {
    const response = await api.get("/randommovie", {
        params: {
            mood,
            genre,
        }
    });
    return response.data;
};