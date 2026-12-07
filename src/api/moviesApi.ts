import { FavoriteMovie, MovieSummary, SearchFilters } from "../types/movie";

interface SearchResponse {
  results?: MovieSummary[];
  movies?: MovieSummary[];
}

interface FavoritesResponse {
  favorites?: FavoriteMovie[];
}

export async function searchMovies(
  filters: SearchFilters,
  page = 1
): Promise<MovieSummary[]> {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("query", filters.query.trim());
  if (filters.genre.trim()) params.set("genre", filters.genre.trim());
  if (filters.year.trim()) params.set("year", filters.year.trim());
  if (filters.director.trim()) params.set("director", filters.director.trim());
  params.set("page", String(page));

  const url = `/api/movies/search?${params.toString()}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Search failed (${res.status})`);
  }

  const data = (await res.json()) as SearchResponse | MovieSummary[];
  if (Array.isArray(data)) return data;
  return data.results ?? data.movies ?? [];
}

export async function getRecommendations(): Promise<MovieSummary[]> {
  const res = await fetch("/api/movies/recommendations");
  if (!res.ok) {
    throw new Error(`Failed to load recommendations (${res.status})`);
  }

  const data = (await res.json()) as SearchResponse | MovieSummary[];
  if (Array.isArray(data)) return data;
  return data.results ?? data.movies ?? [];
}

export async function getFavorites(): Promise<FavoriteMovie[]> {
  const res = await fetch("/api/movies/favorites");
  if (!res.ok) {
    throw new Error(`Failed to load favorites (${res.status})`);
  }

  const data = (await res.json()) as FavoritesResponse | FavoriteMovie[];
  if (Array.isArray(data)) return data;
  return data.favorites ?? [];
}

export async function addFavorite(movie: MovieSummary): Promise<FavoriteMovie> {
  const res = await fetch("/api/movies/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      movieId: movie.id,
      title: movie.title,
      year: movie.year,
      genre: movie.genre,
      director: movie.director,
      posterUrl: movie.posterUrl,
      isFavorite: true,
      watched: false,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to save favorite (${res.status})`);
  }

  return (await res.json()) as FavoriteMovie;
}

export async function toggleWatched(
  movieId: string,
  watched?: boolean
): Promise<FavoriteMovie> {
  const res = await fetch(
    `/api/movies/favorites/${encodeURIComponent(movieId)}/watched`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(typeof watched === "boolean" ? { watched } : {}),
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to update watched status (${res.status})`);
  }

  return (await res.json()) as FavoriteMovie;
}

export async function deleteFavorite(movieId: string): Promise<void> {
  const res = await fetch(
    `/api/movies/favorites/${encodeURIComponent(movieId)}`,
    { method: "DELETE" }
  );

  if (!res.ok) {
    throw new Error(`Failed to delete favorite (${res.status})`);
  }
}