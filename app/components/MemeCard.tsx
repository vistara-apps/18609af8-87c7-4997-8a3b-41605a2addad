'use client';

import { Heart, Share2, Coins } from 'lucide-react';
import Image from 'next/image';

interface MemeCardProps {
  id: string;
  imageUrl: string;
  prompt: string;
  likes: number;
  shares: number;
  mintCount: number;
  rank?: number;
  variant?: 'default' | 'featured' | 'compact';
}

export function MemeCard({
  imageUrl,
  prompt,
  likes,
  shares,
  mintCount,
  rank,
  variant = 'default',
}: MemeCardProps) {
  const isCompact = variant === 'compact';
  const isFeatured = variant === 'featured';

  return (
    <div className={`
      meme-card
      ${isFeatured ? 'shadow-glow border-accent' : ''}
      ${isCompact ? 'p-2' : 'p-4'}
    `}>
      {/* Rank Badge */}
      {rank && rank <= 3 && (
        <div className="absolute top-2 left-2 z-10">
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
            ${rank === 1 ? 'bg-yellow-500 text-black' : ''}
            ${rank === 2 ? 'bg-gray-300 text-black' : ''}
            ${rank === 3 ? 'bg-orange-600 text-white' : ''}
          `}>
            #{rank}
          </div>
        </div>
      )}

      {/* Meme Image */}
      <div className="relative aspect-square bg-surface rounded-lg overflow-hidden mb-3">
        <Image
          src={imageUrl || '/placeholder-meme.png'}
          alt={prompt}
          fill
          className="object-cover"
        />
      </div>

      {/* Meme Info */}
      <div className={isCompact ? 'space-y-1' : 'space-y-2'}>
        <p className={`text-fg font-medium line-clamp-2 ${isCompact ? 'text-sm' : ''}`}>
          {prompt}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-muted text-sm">
          <button className="flex items-center gap-1 hover:text-pink-400 transition-colors duration-200">
            <Heart className="w-4 h-4" />
            <span>{likes}</span>
          </button>
          
          <button className="flex items-center gap-1 hover:text-primary transition-colors duration-200">
            <Share2 className="w-4 h-4" />
            <span>{shares}</span>
          </button>
          
          <div className="flex items-center gap-1">
            <Coins className="w-4 h-4" />
            <span>{mintCount}</span>
          </div>
        </div>

        {/* Action Buttons */}
        {!isCompact && (
          <div className="flex gap-2 pt-2">
            <button className="btn-primary flex-1 text-sm py-2">
              Mint $0.50
            </button>
            <button className="btn-secondary flex-1 text-sm py-2">
              Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
