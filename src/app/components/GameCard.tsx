"use client";
import Link from "next/link";
import Image from "next/image";
import { Game } from "../types/game";
import { useStore } from "../store/useStore";
import clsx from "clsx";
import { useState } from "react";

export default function GameCard({ game }: { game: Game }) {
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const favorites = useStore((s) => s.favorites);
  const isFav = favorites.includes(game.id);

  const [hoverImg, setHoverImg] = useState(false);

  return (
    <article className="bg-white dark:bg-slate-800 rounded-2xl shadow p-3 hover:shadow-lg transition">
      {/* ---------- IMAGE + PREVIEW ---------- */}
      <div
        className="relative w-full h-40 rounded-md overflow-hidden"
        onMouseEnter={() => setHoverImg(true)}
        onMouseLeave={() => setHoverImg(false)}
      >
        <Image
          src={game.thumbnail}
          alt={game.title}
          fill
          priority
          style={{ objectFit: "cover" }}
        />

        {/* ----------- Preview On Hover ----------- */}
        {hoverImg && (
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm text-white p-4 
                          flex flex-col justify-center items-center text-center animate-fadeIn"
          >
            <h3 className="text-lg font-semibold">{game.title}</h3>
            <p className="text-sm text-gray-200 mt-2 line-clamp-3">
              {game.description}
            </p>

            <Link
              href={`/games/${game.slug}`}
              className="mt-4 inline-block bg-indigo-600 px-3 py-1 rounded text-sm"
            >
              Play Now
            </Link>
          </div>
        )}
        {/* ---------------------------------------- */}
      </div>
      {/* -------------------------------------------- */}

      <Link href={`/games/${game.slug}`} className="block">
        <h3 className="mt-3 font-semibold">{game.title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
          {game.description}
        </p>
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <Link
          href={`/games/${game.slug}`}
          className="btn px-3 py-1 rounded-md bg-indigo-600 text-white text-sm"
        >
          Play
        </Link>

        <button
          onClick={() => toggleFavorite(game.id)}
          aria-pressed={isFav}
          className={clsx(
            "text-sm px-2 py-1 rounded-md",
            isFav ? "bg-yellow-400" : "bg-slate-100"
          )}
        >
          {isFav ? "★" : "☆"}
        </button>
      </div>
    </article>
  );
}
