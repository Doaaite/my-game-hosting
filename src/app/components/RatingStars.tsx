'use client';

import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  gameId: string;
}

function RatingStars({ gameId }: RatingStarsProps) {
  const ratings = useStore(s => s.ratings[gameId]);
  const rate = useStore(s => s.rateGame);

  const safeRatings = ratings || [];
  const [selected, setSelected] = useState<number>(
    safeRatings.length ? safeRatings[safeRatings.length - 1] : 0
  );

  return (
    <div className="mt-4">
      <div className="flex items-center gap-1">
        {[1,2,3,4,5].map(n => (
          <Star
            key={n}
            onClick={() => {
              if (selected !== n) {
                rate(gameId, n);
                setSelected(n);
              }
            }}
            className={`w-6 h-6 cursor-pointer ${
              n <= selected ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
            }`}
          />
        ))}
      </div>

      {safeRatings.length > 0 && (
        <p className="text-sm mt-1">Last vote: {selected} ⭐</p>
      )}
    </div>
  );
}

export default RatingStars;
