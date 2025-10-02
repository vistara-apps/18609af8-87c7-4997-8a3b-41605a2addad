'use client';

import { TrendingUp, Sparkles, Trophy } from 'lucide-react';

interface NavigationProps {
  activeTab: 'trending' | 'custom' | 'leaderboard';
  onTabChange: (tab: 'trending' | 'custom' | 'leaderboard') => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'trending' as const, label: 'Trending', icon: TrendingUp },
    { id: 'custom' as const, label: 'Create', icon: Sparkles },
    { id: 'leaderboard' as const, label: 'Leaderboard', icon: Trophy },
  ];

  return (
    <nav className="glass-card border-b border-border sticky top-[73px] z-40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 font-medium transition-all duration-200
                  ${isActive 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-muted hover:text-fg'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
