import pickle
import random
from tmdb import get_movie_details
newmd = pickle.load(open("newmd.pkl", "rb"))
similarvar = pickle.load(open("similarvar.pkl", "rb"))

def recommend(movie):
    movie = movie.strip().lower()
    print("Searching recommendation for:", movie)
    result = newmd[newmd["title"].str.lower() == movie]
    if result.empty:
        return []

    movie_index = result.index[0]
    print("Movie index:", movie_index)
    print("Similarity matrix length:", len(similarvar))
    print(similarvar[movie_index])
    movie_list = sorted(
        list(enumerate(similarvar[movie_index])),
        reverse=True,
        key=lambda x: x[1]
    )[1:6]

    recommendations = []
    for i in movie_list:
        recommendations.append({
            "movie_id": int(newmd.iloc[i[0]]["movie_id"]),
            "title": newmd.iloc[i[0]]["title"]
        })
    print(recommendations)

    return recommendations

def movie_id_from_title(title):
    movie = newmd[
        newmd["title"].str.lower() == title.strip().lower()
    ]
    print("Normalized:", movie)

    if movie.empty:
        return None
    return int(movie.iloc[0]["movie_id"])

def movie_list():
  l=newmd["title"].tolist()
  return l

def movie_exists(title):
    return title.strip().lower() in newmd["title"].str.lower().values

MOODS = {
    "Happy": [
        "comedy",
        "family",
        "animation",
        "funny",
    ],

    "Romantic": [
        "romance",
        "love",
    ],

    "Excited": [
        "action",
        "adventure",
        "superhero",
    ],

    "Scary": [
        "horror",
        "monster",
        "ghost",
        "killer",
    ],

    "Mind Blown": [
        "science",
        "space",
        "future",
        "mystery",
    ]
}

def get_random_movie(mood="", genre=""):
    filtered = newmd.copy()
    if filtered.empty:
        return {"error": "No movies found"}
    if mood:
        keywords = MOODS.get(mood, [])
        filtered = filtered[filtered["tags"].apply(lambda x: any(word in x.lower() for word in keywords))]

    if genre:
        filtered = filtered[filtered["tags"].str.lower().str.contains(genre.lower(),na=False)]

    movies = filtered.sample(frac=1).reset_index(drop=True)
    for _, movie in movies.iterrows():
        details = get_movie_details(movie["movie_id"])
        if "error" in details:
            continue
        else:
            return details

    return {"error": "No movie found"}







    



