// app/anime/[id]/AnimeClient.tsx
"use client";

import { useState, useEffect } from "react";
export default function AnimeClient({ anime }: { anime: any }) {
  const [favourite, setFavourite] = useState(false);
  const [watched, setWatched] = useState(false);
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    if(typeof window !== "undefined"){
      const access = localStorage.getItem("access");
      setToken(access);
      
      if(access){
        checkStatus(anime.mal_id, access)
      }
    }


  }, [])

  console.log(token);
  const date_converter = (date: Date) => {
    const dt = new Date(date);
    const dd = String(dt.getDate()).padStart(2, "0");
    const mm = String(dt.getMonth() + 1).padStart(2, "0");
    const yyyy = dt.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  };

  const checkStatus = async (animeId: number, token: string) => {
  try {
    const favRes = await fetch(`http://127.0.0.1:8000/recommendar/favourite/check/?anime_id=${animeId}`, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });
    const favData = await favRes.json();

    const watchedRes = await fetch(`http://127.0.0.1:8000/recommendar/watched/check/?anime_id=${animeId}`, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });
    const watchedData = await watchedRes.json();

    setFavourite(favData.favourite);
    setWatched(watchedData.watched);
  } catch (error) {
    console.error("Error checking anime status:", error);
  }
};


  const addFavourite = async (animeId) => {
    if (!token) {
    console.error("No token found in state!");
    return;
  }
    if(!favourite){
        const res = await fetch("http://127.0.0.1:8000/recommendar/favourite/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({anime_id: animeId})
        });
    } else {
        const res = await fetch("http://127.0.0.1:8000/recommendar/favourite/remove-by-anime-id/", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({anime_id: animeId})
        });
    }
    }

  const addWatched = async (animeId) => {
    if (!token) {
    console.error("No token found in state!");
    return;
  }
    if(!watched){
        const res = await fetch("http://127.0.0.1:8000/recommendar/watched/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({anime_id: animeId})
        });
    } else {
        const res = await fetch("http://127.0.0.1:8000/recommendar/watched/remove-by-anime-id/", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({anime_id: animeId})
        });
    }
    }

  const handleFavourite = () => {
    setFavourite(!favourite);
    addFavourite(anime.mal_id)
  }

  const handleWatched = () => {
    setWatched(!watched);
    addWatched(anime.mal_id);
  }

  const date_from = anime.aired?.from ? date_converter(anime.aired.from) : "N/A";
  const date_to = anime.aired?.to ? date_converter(anime.aired.to) : "N/A";

  const episode_count: number = anime.episodes ?? 0;
  const episodes: number[] = Array.from({ length: episode_count }, (_, i) => i + 1);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold w-full h-12 bg-blue-950 text-blue-200 text-center px-4 py-2">
        {anime.title}
      </h1>
      <div className="py-0.5 w-full bg-blue-200"></div>

      <div className="grid grid-cols-4 px-4 py-2">
        <div className="col-span-1 flex flex-col items-center my-4">
          <img
            className="rounded-md"
            src={anime.images.jpg.image_url}
            alt={anime.title}
          />
          <p className="px-2 py-1 text-md">
            <span className="text-md font-bold px-1 text-blue-200">Aired:</span>{" "}
            {date_from} to {date_to}
          </p>

          <label className="flex flex-row items-center gap-2 py-2">
            <input
              type="checkbox"
              checked={favourite}
              onChange={() => handleFavourite()}
            />
            <span className="text-white">Favourite</span>
          </label>
        <label className="flex flex-row items-center gap-2 py-2">
            <input
              type="checkbox"
              checked={watched}
              onChange={() => handleWatched()}
            />
            <span className="text-white">Watched</span>
          </label>
        </div>

        <div className="col-span-3 flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold text-white px-2 py-1">Synopsis</h2>
          <p className="mt-2">{anime.synopsis}</p>

          <div className="grid grid-cols-8 gap-2 items-center justify-center px-4 my-4 py-2">
            {episodes.map((episode) => (
              <button
                key={episode}
                className="px-3 py-1.5 bg-blue-600 text-lg text-white hover:bg-blue-700 rounded-md cursor-pointer"
              >
                Ep {episode}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
