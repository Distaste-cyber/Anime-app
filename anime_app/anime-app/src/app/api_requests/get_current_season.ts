const fetchSeasonalAnime = async (year: number, season: string) => {
  const endpoint = `https://api.jikan.moe/v4/seasons/${year}/${season}?page=1&limit=10`;

  try {
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Network error: ${response.status}`);
    }

    const data = await response.json();

    // Optionally sort by popularity (descending)
    data.data.sort((a: any, b: any) => b.popularity - a.popularity);

    return data;
  } catch (error) {
    console.error("Failed to fetch seasonal anime:", error);
    return null;
  }
};

export default fetchSeasonalAnime;
