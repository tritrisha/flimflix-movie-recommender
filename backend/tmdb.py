import requests
from config import TMDB_API_KEY, BASE_URL, IMAGE_URL

def get_movie_details(movie_id):
    url = f"{BASE_URL}/movie/{movie_id}?api_key={TMDB_API_KEY}"
    try:
        response = requests.get(url, timeout=10)
    except requests.exceptions.RequestException as e:
        print("TMDB Connection Error:", e)
        return None
    if response.status_code != 200:
        print(response.status_code, response.text)
        return None
    data = response.json()
    return {
        "id": data.get("id"),
        "title": data.get("title"),
        "overview": data.get("overview", ""),
        "poster": IMAGE_URL + data["poster_path"] if data.get("poster_path") else None,
        "backdrop": IMAGE_URL + data["backdrop_path"] if data.get("backdrop_path") else None,
        "rating": round(data.get("vote_average", 0), 1),
        "release_date": data.get("release_date", ""),
        "genres": [g["name"] for g in data.get("genres", [])],
    }

def get_popular_movies():
    url = f"{BASE_URL}/discover/movie?sort_by=popularity.desc&api_key={TMDB_API_KEY}&page=1"
    response = requests.get(url)
    data = response.json()
    movies = []
    for movie in data["results"]:
        movies.append({
            "id": movie["id"],
            "title": movie["title"],
            "poster": IMAGE_URL + movie["poster_path"] if movie["poster_path"] else None,
            "backdrop": IMAGE_URL + movie["backdrop_path"] if movie["backdrop_path"] else None,
            "rating": round(movie["vote_average"], 1),
            "release_date": movie["release_date"],
        })
    return movies

def get_movie_video(movie_id: int):
    url=f"{BASE_URL}/movie/{movie_id}/videos?&api_key={TMDB_API_KEY}"
    response=requests.get(url)
    if response.status_code != 200:
        return {"error": "Failed to fetch movie details."}
    data = response.json()

    for video in data["results"]:
        if video["site"]=="YouTube" and video["type"]== "Trailer" and video["official"]:
            return {
                "name": video["name"],
                "key":video['key'],
                "url": f"https://www.youtube.com/embed/{video['key']}",
                "youtube":f"https://www.youtube.com/watch?v={video['key']}"
            }
        
    return {"error": "Failed to fetch movie Video."}

