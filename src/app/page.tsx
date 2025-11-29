"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { games as allGames } from "./data/games";
import GameCard from "./components/GameCard";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import { useStore } from "./store/useStore";
import { motion } from "framer-motion";

export default function HomePage() {
  const query = useStore((s) => s.query);
  const selectedCategories = useStore((s) => s.selectedCategories);
  const recentlyPlayed = useStore((s) => s.recentlyPlayed);
  const featuredGames = allGames.filter((g) => g.featured === true);
  const [activeTab, setActiveTab] = useState("featured");

  const [visibleGames, setVisibleGames] = useState(8); // أول 8 عناصر
  const loaderRef = useRef<HTMLDivElement>(null);

  const filtered = allGames.filter((g) => {
    const matchesQuery = g.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(g.category);
    return matchesQuery && matchesCategory;
  });

  // Infinite scroll باستخدام IntersectionObserver
  // const handleObserver = useCallback(
  //   (entries: IntersectionObserverEntry[]) => {
  //     const target = entries[0];
  //     if (target.isIntersecting) {
  //       setVisibleGames((prev) => Math.min(prev + 4, filtered.length)); // كل مرة 4 إضافية
  //     }
  //   },
  //   [filtered.length]
  // );
  // تعديل في الجزء الخاص بـ handleObserver لإضافة تأخير
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting) {
        // تأخير زمني 300ms قبل إضافة العناصر الجديدة
        setTimeout(() => {
          setVisibleGames((prev) => Math.min(prev + 4, filtered.length));
        }, 500);
      }
    },
    [filtered.length]
  );

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "20px",
      threshold: 1.0,
    };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [handleObserver]);

  // إعادة ضبط عدد العناصر عند تغيير الفلتر أو البحث
  useEffect(() => {
    setVisibleGames(8);
  }, [query, selectedCategories]);

  return (
    <main className="max-w-6xl mx-auto p-4">
      <motion.main
        className="max-w-6xl mx-auto p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold">Browse Games</h1>
            <p className="text-sm text-slate-500">Play embedded HTML5 games</p>
          </div>
          <div className="flex gap-3">
            <SearchBar />
          </div>
        </section>

        <section className="mt-4">
          <FilterBar />
        </section>

        <section className="mt-6 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-8 text-gray-700 dark:text-gray-300">
              No results found.
            </div>
          ) : (
            filtered
              .slice(0, visibleGames)
              .map((game) => <GameCard key={game.id} game={game} />)
          )}
        </section>

        {/* Loader للـ infinite scroll */}
        {visibleGames < filtered.length && (
          <div
            ref={loaderRef}
            className="col-span-full text-center py-8 text-gray-700 dark:text-gray-300"
          >
            Loading more games...
          </div>
        )}

        <div className="mt-8">
          {/* رأس التبويبات - حجم أكبر + دارك مود */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("featured")}
                className={`py-3 px-1 border-b-2 font-medium text-sm md:text-lg ${
                  activeTab === "featured"
                    ? "border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600"
                }`}
              >
                Featured Games
              </button>

              {recentlyPlayed.length > 0 && (
                <button
                  onClick={() => setActiveTab("recent")}
                  className={`py-3 px-1 border-b-2 font-medium text-sm md:text-lg ${
                    activeTab === "recent"
                      ? "border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600"
                  }`}
                >
                  Recently Played
                </button>
              )}
            </nav>
          </div>

          {/* محتوى التبويبات */}
          <div className="py-6">
            {/* Featured Games Tab */}
            {activeTab === "featured" && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {featuredGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            )}

            {/* Recently Played Tab */}
            {activeTab === "recent" && recentlyPlayed.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {recentlyPlayed.map((id) => {
                  const g = allGames.find((game) => game.id === id);
                  if (!g) return null;
                  return <GameCard key={g.id} game={g} />;
                })}
              </div>
            )}
          </div>
        </div>
      </motion.main>
    </main>
  );
}
