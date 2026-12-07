import { useEffect, useState } from "react";
import {
  addFavorite,
  deleteFavorite,
  getFavorites,
  getRecommendations,
  searchMovies,
  toggleWatched,
} from "./api/moviesApi";
import { FavoritesList } from "./components/FavoritesList";
import { MovieCard } from "./components/MovieCard";
import { SearchBar } from "./components/SearchBar";
import { FavoriteMovie, MovieSummary, SearchFilters } from "./types/movie";

const INITIAL_FILTERS: SearchFilters = {
  query: "",
  genre: "",
  year: "",
  director: "",
};

export default function App() {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [recommended, setRecommended] = useState<MovieSummary[]>([]);
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [tab, setTab] = useState<"browse" | "recommended" | "favorites">("browse");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingRecs, setLoadingRecs] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadRecommendations = async () => {
    setLoadingRecs(true);
    try {
      const recs = await getRecommendations();
      setRecommended(recs);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error loading recommendations"
      );
    } finally {
      setLoadingRecs(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const list = await getFavorites();
      setFavorites(list);
      await loadRecommendations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading favorites");
    }
  };

  const runSearch = async (
    targetFilters: SearchFilters = filters,
    targetPage = 1,
    append = false
  ) => {
    setLoading(true);
    setError(null);
    try {
      const results = await searchMovies(targetFilters, targetPage);
      setMovies((prev) => {
        if (!append) return results;
        const existingIds = new Set(prev.map((m) => m.id));
        return [...prev, ...results.filter((m) => !existingIds.has(m.id))];
      });
      setPage(targetPage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error searching movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadFavorites();
    void runSearch(INITIAL_FILTERS, 1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    void runSearch(INITIAL_FILTERS, 1, false);
  };

  const handleSaveFavorite = async (movie: MovieSummary) => {
    setError(null);
    try {
      await addFavorite(movie);
      await loadFavorites();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error saving favorite");
    }
  };

  const handleToggleWatched = async (movieId: string) => {
    setError(null);
    try {
      const updated = await toggleWatched(movieId);
      setFavorites((prev) =>
        prev.map((item) => (item.movieId === movieId ? updated : item))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error updating watched status");
    }
  };

  const handleDeleteFavorite = async (movieId: string) => {
    setError(null);
    try {
      await deleteFavorite(movieId);
      await loadFavorites();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error deleting favorite");
    }
  };

  const savedIds = new Set(
    favorites.filter((f) => f.isFavorite).map((f) => f.movieId)
  );
  const watchedCount = favorites.filter((f) => f.watched).length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">Movie Explorer</h1>
            <p className="text-xs text-gray-500">
              Browse TMDB movies, movie recommendations, and track your favorites movies
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("browse")}
              className={`text-sm px-3 py-1.5 rounded border ${
                tab === "browse"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Browse Movies ({movies.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("recommended");
                void loadRecommendations();
              }}
              className={`text-sm px-3 py-1.5 rounded border ${
                tab === "recommended"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Recommended ({recommended.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("favorites")}
              className={`text-sm px-3 py-1.5 rounded border ${
                tab === "favorites"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Favorites ({favorites.length}) • Watched ({watchedCount})
            </button>
          </div>
        </div>
      </header>

      <main className="w-full px-6 py-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded p-3 mb-6">
            {error}
          </div>
        )}

        {tab === "browse" && (
          <>
            <SearchBar
              filters={filters}
              loading={loading}
              onChange={setFilters}
              onSubmit={() => void runSearch(filters, 1, false)}
              onReset={handleReset}
            />

            {movies.length === 0 && !loading ? (
              <p className="text-sm text-gray-500 bg-white border border-gray-200 rounded p-4">
                No movies found. Try adjusting your search or filters.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      isSaved={savedIds.has(movie.id)}
                      onSaveFavorite={(m) => void handleSaveFavorite(m)}
                    />
                  ))}
                </div>

                {movies.length > 0 && (
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => void runSearch(filters, page + 1, true)}
                      className="bg-white border border-gray-300 text-gray-800 text-sm px-6 py-2 rounded hover:bg-gray-100 disabled:opacity-50"
                    >
                      {loading ? "Loading..." : "Load More Movies"}
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {tab === "recommended" && (
          <section>
            <div className="mb-4">
              <h2 className="text-base font-semibold">Recommended For You</h2>
              <p className="text-xs text-gray-500">
                Generated from the genres and directors of your saved favorites
              </p>
            </div>

            {loadingRecs ? (
              <p className="text-sm text-gray-500 bg-white border border-gray-200 rounded p-4">
                Loading recommendations...
              </p>
            ) : recommended.length === 0 ? (
              <p className="text-sm text-gray-500 bg-white border border-gray-200 rounded p-4">
                Save some favorite movies first to get recommendations based on
                their genres and directors.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {recommended.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isSaved={savedIds.has(movie.id)}
                    onSaveFavorite={(m) => void handleSaveFavorite(m)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "favorites" && (
          <div className="max-w-3xl">
            <h2 className="text-base font-semibold mb-3">
              Saved Favorites ({favorites.length}) • {watchedCount} Watched
            </h2>
            <FavoritesList
              favorites={favorites}
              onToggleWatched={(id) => void handleToggleWatched(id)}
              onRemove={(id) => void handleDeleteFavorite(id)}
            />
          </div>
        )}
      </main>
    </div>
  );
}