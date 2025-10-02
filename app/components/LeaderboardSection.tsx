'use client';

import { Trophy, Medal, Crown } from 'lucide-react';
import { MemeCard } from './MemeCard';

const MOCK_LEADERBOARD = [
  {
    id: '1',
    rank: 1,
    imageUrl: '/placeholder-meme.png',
    prompt: 'When you finally understand blockchain',
    likes: 5432,
    shares: 2341,
    mintCount: 567,
    creator: '@memeLord',
  },
  {
    id: '2',
    rank: 2,
    imageUrl: '/placeholder-meme.png',
    prompt: 'Crypto traders during a bull run',
    likes: 4321,
    shares: 1987,
    mintCount: 432,
    creator: '@cryptoKing',
  },
  {
    id: '3',
    rank: 3,
    imageUrl: '/placeholder-meme.png',
    prompt: 'AI trying to understand human memes',
    likes: 3876,
    shares: 1654,
    mintCount: 389,
    creator: '@aiEnthusiast',
  },
  {
    id: '4',
    rank: 4,
    imageUrl: '/placeholder-meme.png',
    prompt: 'Elon Musk discovering Bitcoin on Mars',
    likes: 3456,
    shares: 1432,
    mintCount: 321,
    creator: '@spaceMemer',
  },
];

export function LeaderboardSection() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold">Top Memes</h2>
        </div>
        <p className="text-muted">Most viral memes ranked by engagement</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MOCK_LEADERBOARD.slice(0, 3).map((meme) => (
          <div key={meme.id} className="top3-row">
            <div className="flex items-center gap-2 mb-3">
              {meme.rank === 1 && <Crown className="w-5 h-5 text-yellow-500" />}
              {meme.rank === 2 && <Medal className="w-5 h-5 text-gray-400" />}
              {meme.rank === 3 && <Medal className="w-5 h-5 text-orange-600" />}
              <span className="font-bold text-lg">#{meme.rank}</span>
              <span className="text-sm text-muted ml-auto">{meme.creator}</span>
            </div>
            <MemeCard {...meme} variant="compact" />
          </div>
        ))}
      </div>

      {/* Rest of Leaderboard */}
      <div className="space-y-3">
        {MOCK_LEADERBOARD.slice(3).map((meme) => (
          <div key={meme.id} className="leaderboard-row">
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-muted w-12">
                #{meme.rank}
              </div>
              <div className="flex-1">
                <MemeCard {...meme} variant="compact" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <button className="btn-secondary w-full py-3">
        Load More Memes
      </button>
    </div>
  );
}
