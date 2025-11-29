// app/games/[slug]/page.tsx
'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { games } from '../../data/games';
import { useStore } from '../../store/useStore';
import GameIframe from '../../components/GameIframe';
import Link from 'next/link';
import { use } from 'react';
import RatingStars from '@/app/components/RatingStars';
import GameCard from '@/app/components/GameCard';
import { motion } from "framer-motion";

// export default function GamePage({ params }: { params: { slug: string } }) {
//   const { slug } = params;
export default function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params); // فك الـ Promise
  const game = games.find(g => g.slug === slug);
  const router = useRouter();
  const addRecentlyPlayed = useStore(s => s.addRecentlyPlayed);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!game) return;
    addRecentlyPlayed(game.id);
  }, [game, addRecentlyPlayed]);

  if (!game) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <button onClick={() => router.back()} className="mb-4">Back</button>
        <div>Game not found.</div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-4">
               <motion.main
            className="max-w-6xl mx-auto p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
      <div className="mb-4">
        <Link href="/" className="text-sm text-slate-600">← Back to home</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-black rounded-lg overflow-hidden" style={{ minHeight: 400 }}>
            <GameIframe iframeUrl={game.iframeUrl} onError={() => setError('Failed to load game.')} />
          </div>
          {error && <div className="mt-2 text-red-500">{error}</div>}
        </div>

        <aside className="space-y-4">
          {/* <img src={game.thumbnail} alt={game.title} className="w-full rounded-md" /> */}

          <div>
            <h1 className="text-2xl font-bold">{game.title}</h1>
            <p className="text-sm text-slate-500">{game.category}</p>
            <p className="mt-3 text-slate-700">{game.description}</p>
            <RatingStars gameId={game.id} />

          </div>
        </aside>
      </div>

      {/* <section className="mt-8">
        <h3 className="text-lg font-semibold">Related games</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          {games.filter(g => g.category === game.category && g.id !== game.id).slice(0,4).map(g => (
            <Link key={g.id} href={`/games/${g.slug}`} className="block p-2 bg-white rounded-md shadow">
              <img src={g.thumbnail} alt={g.title} className="w-full h-40 object-cover rounded" />
              <div className="text-sm mt-1">{g.title}</div>
            </Link>
          ))}
        </div>
      </section> */}
      <section className="mt-8">
  <h1 className="text-lg font-semibold">Related games</h1>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3">
    {games
      .filter(g => g.category === game.category && g.id !== game.id)
      .slice(0, 4)
      .map(g => (
        <GameCard key={g.id} game={g} />
      ))}
  </div>
</section>
</motion.main>

    </main>
  );
}

