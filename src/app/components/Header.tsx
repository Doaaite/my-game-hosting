"use client";

import Link from "next/link";
import { useStore } from "../store/useStore";
import { Moon, Sun, Heart } from "lucide-react";
import { games } from "../data/games";

export default function Header() {
  const dark = useStore((s) => s.darkMode);
  const toggleDark = useStore((s) => s.toggleDarkMode);
  const favorites = useStore((s) => s.favorites);

  return (
    <header className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 shadow">
      <Link href="/" className="font-bold text-xl text-black dark:text-white">
        GameHub
      </Link>

      <div className="flex items-center gap-4">
        <Link href="/favorites" className="relative">
          <Heart className="w-6 h-6 text-red-500" />
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {favorites.length}
            </span>
          )}
        </Link>

        <button
          onClick={toggleDark}
          className="
    p-2 rounded
    bg-gray-100 dark:bg-gray-700          /* خلفية الزر في Light / Dark */
    text-gray-800 dark:text-yellow-400    /* لون الأيقونة أو النص في Light / Dark */
    hover:bg-slate-200 dark:hover:bg-slate-600
    transition-colors
  "
          aria-label="Toggle Dark Mode"
        >
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
