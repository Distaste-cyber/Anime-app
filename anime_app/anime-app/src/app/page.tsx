"use client";

import fetchAnime from "./api_requests/get_anime";
import fetchCurrentAnime from "./api_requests/get_current_anime";
import fetchSeasonalAnime from "./api_requests/get_current_season";
import { Anime } from "./api_requests/jikan_type";
import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";

const Home: React.FC = () => {
  const [data, setData] = useState<Anime[]>([]);
  const [currData, setCurrData] = useState<Anime[]>([]);
  const [seasonalData, setSeasonalData] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [year, setYear] = useState<number>(2025);
  const [season, setSeason] = useState<string>("fall");


  useEffect(() => {
    const loadAll = async () => {
      try {
        const [popularRes, currentRes, seasonalRes] = await Promise.all([
          fetchAnime(),
          fetchCurrentAnime(),
          fetchSeasonalAnime(year, season),
        ]);

        setData(popularRes?.data ?? []);
        setCurrData(currentRes?.data ?? []);
        setSeasonalData(seasonalRes?.data ?? []);
      } catch (err) {
        console.error("Failed to fetch anime:", err);
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, [season, year]);

  const sections = useMemo(
    () => [
      { title: "Most Popular Anime", data },
      { title: "Current Anime", data: currData },
      { title: "Seasonal Anime", data: seasonalData },
    ],
    [data, currData, seasonalData]
  );

  const handleClick = (id: number, list: Anime[]) => {
    const anime_id = list[id]?.mal_id;
    if (anime_id) router.push(`/anime/${anime_id}`);
  };

  const seasonSelector = (section) => {
    if(section.title == "Seasonal Anime"){
      return (<div className="flex flex-row py-2 px-4">
        <label htmlFor="year">Select Year :</label>
        <select id="year" value={year} onChange={(e) => setYear(Number(e.target.value))}>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
        <option value="2022">2022</option>
        <option value="2021">2021</option>
        <option value="2020">2020</option>
        <option value="2019">2019</option>
        <option value="2018">2018</option>
        </select>

         <label htmlFor="season">Select Season :</label>
        <select id="year" value={season} onChange={(e) => {setSeason(e.target.value);
        }}>
        <option value="winter">winter</option>
        <option value="spring">spring</option>
        <option value="summer">summer</option>
        <option value="fall">fall</option>
        </select>
        </div>


      )
    }
  }

  if (loading) {
    return (
      <main className="flex items-center justify-center h-screen bg-blue-950 text-blue-200">
        <p>Loading anime data...</p>
      </main>
    );
  }

  return (
    <main className="bg-blue-950 text-blue-200 min-h-screen w-full flex flex-col items-center">
      {sections.map((section, sectionIdx) => (
        <div key={sectionIdx} className="flex flex-col p-4">
          <h2 className="font-bold text-2xl text-center mb-2">
            {section.title}
          </h2>

          {seasonSelector(section)}

          <div className="flex flex-row flex-nowrap overflow-x-auto p-2 scrollbar-thin scrollbar-thumb-blue-400">
            {section.data.slice(0, 30).map((anime, idx) => (
              <div
                key={anime.mal_id}
                className="relative group w-[120px] h-[180px] rounded-md m-2 overflow-hidden bg-white flex-shrink-0"
                onClick={() => handleClick(idx, section.data)}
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
                  <h3 className="text-blue-300 text-sm font-bold text-center">
                    {anime.title ?? "Unknown"}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
};

export default Home;
