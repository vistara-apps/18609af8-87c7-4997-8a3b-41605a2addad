'use client';

import { useState } from 'react';
import { Sparkles, TrendingUp, Zap, Trophy } from 'lucide-react';
import { MemeCard } from './components/MemeCard';
import { CustomPromptForm } from './components/CustomPromptForm';
import { TrendingSection } from './components/TrendingSection';
import { LeaderboardSection } from './components/LeaderboardSection';
import { Navigation } from './components/Navigation';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'trending' | 'custom' | 'leaderboard'>('trending');

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">MemeForge</h1>
                <p className="text-xs text-muted">Turn trends into viral memes</p>
              </div>
            </div>
            
            <button className="btn-primary text-sm px-4 py-2">
              <Zap className="w-4 h-4 inline mr-1" />
              Mint as NFT
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'trending' && <TrendingSection />}
        {activeTab === 'custom' && <CustomPromptForm />}
        {activeTab === 'leaderboard' && <LeaderboardSection />}
      </main>

      {/* Footer */}
      <footer className="glass-card border-t border-border mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-muted">
          <p>Built on Base • Powered by OnchainKit</p>
          <p className="mt-2">Generate memes, mint NFTs, earn from virality</p>
        </div>
      </footer>
    </div>
  );
}
