const fetchCurrentAnime = async () => {
    const endpoint = "https://api.jikan.moe/v4/anime?status=airing&limit=10";

    const data = await fetch(endpoint).then(
        response => {
            if(!response.ok){
                throw new Error(
                    "Network error: " + response.status
                )
            }
            return response.json();
        }).catch(error => {
            console.log("Network error: " + error)
        })

        return data
    }

export default fetchCurrentAnime;