import { useEffect, useState } from "react";
import { Info, VideoIcon } from "lucide-react";

export default function HeroBanner({movie,onInfoClick,onVideoClick,getVideo,}) {
    const [hover, setHover] = useState(false);
    const [videoKey, setVideoKey] = useState(null);

    useEffect(() => {
        if (!hover || !movie) return;
        const timer = setTimeout(async () => {
        const key = await getVideo(movie.id);
        if (key) {
            setVideoKey(key);
        }
        }, 1000);
        return () => clearTimeout(timer);
    }, [hover, movie, getVideo]);

    if (!movie) return null;
  return (
        <div
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => {
                setHover(false);
                setVideoKey(null);
            }}
            className="relative h-[75vh] w-full overflow-hidden rounded-2xl"
        >
            {videoKey ? (
                <iframe
                    className="absolute inset-0 h-full w-full"
                   src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoKey}&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&fs=0&disablekb=1`}
                    allow="autoplay"
                    allowFullScreen
                />
            ) : (
                <img
                    src={movie.backdrop}
                    alt={movie.title}
                    className="absolute inset-0 h-full w-full object-cover "
                />
            )}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />

      <div className="absolute bottom-16 left-10 max-w-xl z-10">
        <h1 className="text-6xl font-black">{movie.title}</h1>

        <p className="mt-6 text-lg text-gray-200">
          {movie.overview}
        </p>
        <div className="mt-8 flex gap-4">
            <button
            onClick={() => onInfoClick(movie.id)}
            className=" flex items-center gap-2 mt-8 font-semibold text-white font-mono hover:text-blue-300  ">
                <Info size={15}/>Info
            </button>
            <button
            onClick={() => {
                onVideoClick(movie.id)}}
            className=" flex items-center gap-2 mt-8 font-semibold font-mono text-white  hover:text-blue-300">
                <VideoIcon size={15}/>Watch
            </button>
        </div>
      </div>
    </div>
  );
}