export interface MovieSummary {
  id: string;
  title: string;
  year?: number;
  genre: string[];
  director?: string;
  overview?: string;
  posterUrl?: string;
  rating?: number;
}

export interface FavoriteMovie {
  _id?: string;
  movieId: string;
  title: string;
  year?: number;
  genre: string[];
  director?: string;
  posterUrl?: string;
  isFavorite: boolean;
  watched: boolean;
}

export interface SearchFilters {
  query: string;
  genre: string;
  year: string;
  director: string;
}