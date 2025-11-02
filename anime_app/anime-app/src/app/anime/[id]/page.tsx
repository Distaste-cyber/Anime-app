// app/anime/[id]/page.tsx

import fetchAnimeID from "@/app/api_requests/get_anime_by_id";
import AnimeClient from "./AnimeClient";

export default async function AnimePage({ params }: { params: { id: string } }) {
  const { id } = await params; // no need for await here
  const anime = await fetchAnimeID(id); // ✅ server-side fetch

  return <AnimeClient anime={anime} />;
}
