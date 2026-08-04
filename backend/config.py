from dotenv import load_dotenv
import os

load_dotenv()

TMDB_API_KEY = os.getenv("API_KEY")
BASE_URL = os.getenv("BASE_URL")
IMAGE_URL = os.getenv("IMAGE_URL")