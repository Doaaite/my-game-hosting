"use client";

import { useStore } from "../store/useStore";
import { games } from "../data/games";
import GameCard from "../components/GameCard";
import { motion } from "framer-motion";

export default function FavoritesPage() {
  const favorites = useStore((s) => s.favorites);
  const favGames = games.filter((g) => favorites.includes(g.id));

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.main
        className="max-w-6xl mx-auto p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold mb-6">Your Favorite Games</h1>

        {favGames.length === 0 && (
          <div className="col-span-full py-2 text-gray-700 dark:text-gray-300">
            No favorite games yet.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {favGames.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </motion.main>
    </div>
  );
}
