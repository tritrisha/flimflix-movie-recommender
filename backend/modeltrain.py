# %%
import numpy as np
import pandas as pd

# %%
movies=pd.read_csv('tmdb_5000_movies.csv')
credits=pd.read_csv('tmdb_5000_credits.csv')

# %%
movies=movies.merge(credits, on='title')

# %%
movies.info()

# %%
movies=movies[['movie_id','title','overview','genres','keywords','cast','crew']]

# %%
movies.head(3)

# %%
movies.dropna(inplace=True)

# %%
movies.iloc[0]

# %%
import ast
def convert(x):
    k=[]
    for i in ast.literal_eval(x):
        k.append(i['name'])
    return k

# %%
movies['genres']=movies['genres'].apply(convert)

# %%
movies['keywords']=movies['keywords'].apply(convert)

# %%
def convert1(x):
    k=[]
    c=0
    for i in ast.literal_eval(x):
        if c!=3:
            k.append(i['name'])
        else:
            break
    return k

# %%
movies['cast']=movies['cast'].apply(convert1)

# %%
def directorfind(x):
    k=[]
    for i in ast.literal_eval(x):
        if i['job']=='Director':
            k.append(i['name'])
            break
    return k

# %%
movies['crew']=movies['crew'].apply(directorfind)

# %%
movies.head()

# %%
movies['overview']=movies['overview'].apply(lambda x: x.split())

# %%
movies.head()

# %%
movies['genres']=movies['genres'].apply(lambda x: [i.replace(' ', '') for i in x])
movies['keywords']=movies['keywords'].apply(lambda x: [i.replace(' ', '') for i in x])
movies['cast']=movies['cast'].apply(lambda x: [i.replace(' ', '') for i in x])
movies['crew']=movies['crew'].apply(lambda x: [i.replace(' ', '') for i in x])

# %%
movies['tags']=movies['overview']+movies['genres']+movies['keywords']+movies['cast']+movies['crew']

# %%
newmd=movies[['movie_id', 'title', 'tags']]

# %%
newmd['tags']=newmd['tags'].apply(lambda x: " ".join(x))

# %%
newmd['tags']=newmd['tags'].apply(lambda x: x.lower())

# %%
import nltk
from nltk.stem.porter import PorterStemmer
ps=PorterStemmer()

# %%
def stem(t):
    y=[]
    for i in t.split():
       y.append(ps.stem(i)) 

    return " ".join(y)

# %%
newmd['tags']=newmd['tags'].apply(stem)

# %%
from sklearn.feature_extraction.text import CountVectorizer
cv=CountVectorizer(max_features=5000,stop_words='english')
vec=cv.fit_transform(newmd['tags']).toarray()

# %%
newmd

# %%
newmd.reset_index(drop=True, inplace=True)

# %%
from sklearn.metrics.pairwise import cosine_similarity

# %%
similarvar=cosine_similarity(vec)

# %%
sorted(list(enumerate(similarvar[0])), reverse=True, key=lambda x:x[1])[0:6]

# %%
print(newmd)

# %%
def recommend(movie):
    movie=movie.lower()
    if movie in newmd["title"].str.lower().values:
        movie_index = newmd[newmd["title"].str.lower() == movie].index[0]
    else:
        return "Movie not found in the dataset."

    movie_list = sorted(list(enumerate(similarvar[movie_index])),reverse=True,key=lambda x: x[1])[1:6]

    recommendations = []
    for i in movie_list:
        recommendations.append(newmd.iloc[i[0]].title)
    return recommendations




# %%
print(recommend("Avatar"))

# %%
import pickle

# %%
pickle.dump(newmd, open('newmd.pkl', 'wb'))
pickle.dump(similarvar, open('similarvar.pkl', 'wb'))


