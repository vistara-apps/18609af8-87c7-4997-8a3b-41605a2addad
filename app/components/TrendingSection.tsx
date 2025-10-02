'use client';

import { useState } from 'react';
import { TrendingUp, Hash, RefreshCw } from 'lucide-react';
import { MemeCard } from './MemeCard';

const MOCK_TRENDING_TOPICS = [
  { id: '1', topic: '#ElonMusk', count: '125K tweets' },
  { id: '2', topic: '#Bitcoin', count: '89K tweets' },
  { id: '3', topic: '#AI', count: '67K tweets' },
  { id: '4', topic: '#Crypto', count: '54K tweets' },
];

const MOCK_TRENDING_MEMES = [
  {
    id: '1',
    imageUrl: '/placeholder-meme.png',
    prompt: 'Elon Musk discovering Bitcoin on Mars',
    likes: 1234,
    shares: 567,
    mintCount: 89,
  },
  {
    id: '2',
    imageUrl: '/placeholder-meme.png',
    prompt: 'AI trying to understand human memes',
    likes: 987,
    shares: 432,
    mintCount: 67,
  },
  {
    id: '3',
    imageUrl: '/placeholder-meme.png',
    prompt: 'Crypto traders during a bull run',
    likes: 876,
    shares: 321,
    mintCount: 54,
  },
  {
    id: '4',
    imageUrl: '/placeholder-meme.png',
    prompt: 'When you finally understand blockchain',
    likes: 765,
    shares: 298,
    mintCount: 43,
  },
];

export function TrendingSection() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-6">
      {/* Trending Topics */}
      <div className="glass-card p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Trending on X</h2>
          </div>
          
          <button
            onClick={handleRefresh}
            className="p-2 hover:bg-surface rounded-lg transition-colors duration-200"
          >
            <RefreshCw className={`w-5 h-5 text-muted ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {MOCK_TRENDING_TOPICS.map((topic) => (
            <button
              key={topic.id}
              className="glass-card p-4 rounded-lg hover:bg-opacity-15 transition-all duration-200 text-left"
            >
              <div className="font-bold text-primary mb-1">{topic.topic}</div>
              <div className="text-xs text-muted">{topic.count}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Memes */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold">Hot Memes Right Now</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_TRENDING_MEMES.map((meme) => (
            <MemeCard key={meme.id} {...meme} variant="featured" />
          ))}
        </div>
      </div>
    </div>
  );
}
