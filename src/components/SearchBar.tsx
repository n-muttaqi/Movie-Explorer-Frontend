import { FormEvent } from "react";
import { SearchFilters } from "../types/movie";

interface SearchBarProps {
  filters: SearchFilters;
  loading: boolean;
  onChange: (updated: SearchFilters) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function SearchBar({
  filters,
  loading,
  onChange,
  onSubmit,
  onReset,
}: SearchBarProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded p-4 mb-6 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          placeholder="Movie title (e.g. Inception)"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Genre (e.g. Action)"
          value={filters.genre}
          onChange={(e) => onChange({ ...filters, genre: e.target.value })}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Year (e.g. 2010)"
          value={filters.year}
          onChange={(e) => onChange({ ...filters, year: e.target.value })}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Director (e.g. Nolan)"
          value={filters.director}
          onChange={(e) => onChange({ ...filters, director: e.target.value })}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded hover:bg-gray-100"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
