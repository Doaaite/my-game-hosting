// components/FilterBar.tsx
"use client";
// import { useStore } from '@/store/useStore';
import { useStore } from "../store/useStore";
// import { games } from '@/data/games';
import { games } from "../data/games";

export default function FilterBar() {
  const selected = useStore((s) => s.selectedCategories);
  const toggleCategory = useStore((s) => s.toggleCategory);
  const clearFilters = useStore((s) => s.clearFilters);

  const categories = Array.from(new Set(games.map((g) => g.category)));

  return (
    <div className="flex gap-2 flex-wrap items-center">
      {categories.map((cat) => {
        const active = selected.includes(cat);
        return (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`px-3 py-1 rounded-full text-sm ${
              active ? "bg-indigo-600 text-white" : "bg-slate-100"
            }`}
          >
            {cat}
          </button>
        );
      })}
      <button
        onClick={clearFilters}
        className="ml-2 text-sm text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors"
      >
        Clear
      </button>
    </div>
  );
}
