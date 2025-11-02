"use client";
import { useEffect, useState } from "react";
import fetchAnimeID from "../api_requests/get_anime_by_id";
import { Anime, DjangoAnime } from "../api_requests/jikan_type";
import { useRouter } from "next/navigation";

const UserPage: React.FC = () => {
  const [loggedIn, setLoggedin] = useState(false);
  const [favorite, setFavourite] = useState<DjangoAnime[]>([]);
  const [watched, setWatched] = useState<DjangoAnime[]>([]);
  const [favoriteData, setFavouriteData] = useState<Anime[]>([]);
  const [watchedData, setWatchedData] = useState<Anime[]>([]);

  const favouriteEndpoint = "http://127.0.0.1:8000/recommendar/favourite/";
  const watchedEndpoint = "http://127.0.0.1:8000/recommendar/watched/";
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      setLoggedin(true);
      getFavorites(token);
      getWatched(token);
    }
  }, []);

  useEffect(() => {
    if (favorite.length > 0) {
      getFavoriteAnime(favorite);
    }
  }, [favorite]);

  useEffect(() => {
    if (watched.length > 0) {
      getWatchedAnime(watched);
    }
  }, [watched]);

  async function getFavorites(token: string) {
    const res = await fetch(favouriteEndpoint, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setFavourite(data);
  }

  async function getWatched(token: string) {
    const res = await fetch(watchedEndpoint, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setWatched(data);
  }

  const handleClick = (id: number, list: Anime[]) => {
    const anime_id = list[id]?.mal_id;
    if (anime_id) router.push(`/anime/${anime_id}`);
  };
  async function getFavoriteAnime(favorites: DjangoAnime[]) {
    const results = await Promise.all(
      favorites.map((a) => fetchAnimeID(String(a.anime_id)))
    );
    setFavouriteData(results);
  }

  async function getWatchedAnime(watched: DjangoAnime[]) {
    const results = await Promise.all(
      watched.map((a) => fetchAnimeID(String(a.anime_id)))
    );
    setWatchedData(results);
  }

  return (
    <div className="bg-blue-950 h-screen w-full flex justify-center items-center">
      {loggedIn ? (
        <div className="w-[90%] h-screen py-6 bg-blue-100 shadow-md shadow-blue-200 flex flex-col justify-center items-center px-4">
          <h3 className="text-xl text-blue-900">Welcome Back!</h3>
          <h3 className="text-xl text-blue-950 font-bold mx-4p my-2"> Favourite Anime </h3>
          <div className="w-[90%] flex flex-row px-4 py-2">
            {
              favoriteData.map((anime, idx) => (
              <div
                key={anime.mal_id}
                className="relative group w-[120px] h-[180px] rounded-md m-2 overflow-hidden bg-white flex-shrink-0"
                onClick={() => handleClick(idx, favoriteData)}
              >
                <img
                  src={anime.images?.jpg?.image_url ?? ""}
                  alt={anime.title}
                  className="object-cover w-full h-full"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col p-4 items-center justify-center
                  bg-gray-950 opacity-0 group-hover:opacity-70 
                  transition-opacity duration-500">
                  <h3 className="text-blue-900 text-sm font-bold text-center">
                    {anime.title ?? "Unknown"}
                  </h3>
                </div>
              </div>
            ))
            }
          </div>
          
          <h3 className="text-xl text-blue-950 font-bold mx-4p my-2"> Wathced Anime </h3>
          <div className="w-[90%] flex flex-row px-4 py-2">
            {
              watchedData.map((anime, idx) => (
              <div
                key={anime.mal_id}
                className="relative group w-[120px] h-[180px] rounded-md m-2 overflow-hidden bg-white flex-shrink-0"
                onClick={() => handleClick(idx, watchedData)}
              >
                <img
                  src={anime.images?.jpg?.image_url ?? ""}
                  alt={anime.title}
                  className="object-cover w-full h-full"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col p-4 items-center justify-center
                  bg-gray-950 opacity-0 group-hover:opacity-70 
                  transition-opacity duration-500">
                  <h3 className="text-blue-900 text-sm font-bold text-center">
                    {anime.title ?? "Unknown"}
                  </h3>
                </div>
              </div>
            ))
            }
          </div>


        </div>
      ) : (
        <div className="w-[40%] py-6 bg-blue-100 shadow-md shadow-blue-200 flex flex-col justify-center items-center px-4">
          <h3 className="text-xl text-blue-900">Please Log in First</h3>
        </div>
      )}
    </div>
  );
};

export default UserPage;
