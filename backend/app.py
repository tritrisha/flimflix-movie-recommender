from recommender import recommend, movie_id_from_title, movie_list, get_random_movie
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from tmdb import get_movie_details, get_popular_movies, get_movie_video

app = FastAPI(title="Movie Recommendation API")
origins = [
    "http://localhost:3000",
    "https://flimflix-movie-recommender.vercel.app",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/recommend/{movie_title}")
def get_recommendation(movie_title: str):
    movies = recommend(movie_title)
    recommendations = []
    for movie in movies:
        try:
            details = get_movie_details(movie["movie_id"])
            print("Details:", details)
            if details:
                recommendations.append(details)
        except Exception as e:
            print("ERROR for", movie["movie_id"], e)
    return recommendations

@app.get("/movies")
def get_movies():
    l=movie_list()
    return l
    

@app.get("/moviefromid/{moviet}")
def movie_details(moviet: str):
    print("Searching:", repr(moviet))
    movie_id = movie_id_from_title(moviet)
    print("Movie ID:", movie_id)
    if movie_id is None:
        raise HTTPException(
            status_code=404,
            detail="Movie not found"
        )
    return get_movie_details(movie_id)

@app.get("/popular")
def popular_movies():
    return get_popular_movies()

@app.get("/movie/{movie_id}")
def movie_details_by_id(movie_id: int):
    return get_movie_details(movie_id)

@app.get("/video/{movie_id}")
def movie_video(movie_id: int):
    return get_movie_video(movie_id)

@app.get("/randommovie")
def pickmovie(mood: str = "", genre: str = ""):
    return get_random_movie(mood, genre)
    
    






