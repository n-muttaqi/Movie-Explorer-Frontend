import { FavoriteMovie } from "../types/movie";

interface FavoritesListProps {
  favorites: FavoriteMovie[];
  onToggleWatched: (movieId: string) => void;
  onRemove: (movieId: string) => void;
}

export function FavoritesList({
  favorites,
  onToggleWatched,
  onRemove,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return (
      <p className="text-sm text-gray-500 bg-white border border-gray-200 rounded p-4">
        No saved favorites yet.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {favorites.map((item) => (
        <div
          key={item.movieId}
          className="bg-white border border-gray-200 rounded p-3 flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {item.title} {item.year ? `(${item.year})` : ""}
            </p>
            <p className="text-xs text-gray-500">
              {item.watched ? "Watched" : "Unwatched"}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleWatched(item.movieId)}
              className={`text-xs px-2.5 py-1.5 rounded border ${
                item.watched
                  ? "bg-green-50 text-green-700 border-green-300 hover:bg-green-100"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              {item.watched ? "Watched" : "Unwatched"}
            </button>
            <button
              type="button"
              onClick={() => onRemove(item.movieId)}
              className="text-xs px-2.5 py-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}