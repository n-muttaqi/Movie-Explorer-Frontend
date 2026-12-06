import { MovieSummary } from "../types/movie";

interface MovieCardProps {
  movie: MovieSummary;
  isSaved: boolean;
  onSaveFavorite: (movie: MovieSummary) => void;
}

export function MovieCard({ movie, isSaved, onSaveFavorite }: MovieCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded p-3 flex flex-col justify-between">
      <div>
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-60 object-cover rounded mb-3 bg-gray-100"
          />
        ) : (
          <div className="w-full h-60 rounded mb-3 bg-gray-100 flex items-center justify-center text-xs text-gray-400">
            No Poster
          </div>
        )}

        <h3 className="font-semibold text-base text-gray-900">{movie.title}</h3>
        <p className="text-xs text-gray-500 mt-0.5">
          {movie.year ?? "N/A"}
          {movie.rating !== undefined ? ` • ★ ${movie.rating.toFixed(1)}` : ""}
        </p>

        {movie.director && (
          <p className="text-xs text-gray-600 mt-1">Director: {movie.director}</p>
        )}

        {movie.genre.length > 0 && (
          <p className="text-xs text-gray-500 mt-1">{movie.genre.join(", ")}</p>
        )}

        {movie.overview && (
          <p className="text-xs text-gray-600 mt-2 line-clamp-3">{movie.overview}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSaveFavorite(movie)}
        className={`mt-3 w-full text-xs font-medium py-2 px-3 rounded border ${
          isSaved
            ? "bg-green-50 text-green-700 border-green-300"
            : "bg-gray-900 text-white border-gray-900 hover:bg-gray-800"
        }`}
      >
        {isSaved ? "Saved in Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}
