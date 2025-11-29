// components/SearchBar.tsx
'use client';
import { useStore } from "../store/useStore";

export default function SearchBar() {
  const query = useStore(s => s.query);
  const setQuery = useStore(s => s.setQuery);

  return (
    <input
      type="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search games..."
      className="
        w-full md:w-80
        px-3 py-2
        rounded-lg
        border border-gray-300
        bg-white text-black
        placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-indigo-500
        dark:bg-slate-800 dark:text-white dark:placeholder-gray-400
        dark:border-gray-600
        transition-colors
      "
    />
  );
}
