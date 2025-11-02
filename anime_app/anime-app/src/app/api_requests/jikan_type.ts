export interface JikanImage {
  image_url: string;
}

export interface JikanImages {
  jpg: JikanImage;
  webp?: JikanImage;
}

export interface Aired {
  from: string | null;
  to: string | null;
}

export interface Anime {
  mal_id: number;
  title: string;
  synopsis: string | null;
  type: string;
  episodes: number | null;
  status: string;
  score: number | null;
  images: JikanImages;
  aired: Aired;
}

export interface Pagination {
  last_visible_page: number;
  has_next_page: boolean;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}

export interface JikanResponse {
  pagination: Pagination;
  data: Anime[];
}

export interface DjangoAnime {
  id: number;
  anime_id: number;
  user: number;
}