const fetchAnimeID = async (id: string) => {
  try {
    const endpoint = `https://api.jikan.moe/v4/anime/${id}`;
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Network error: ${response.status}`);
    }

    const data = await response.json();
    return data.data; // Jikan wraps anime details inside "data"
  } catch (error) {
    console.log("Failed to fetch anime:", error);
    return null;
  }
};

export default fetchAnimeID;
