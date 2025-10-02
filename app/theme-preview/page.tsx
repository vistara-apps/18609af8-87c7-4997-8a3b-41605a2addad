'use client';

import { useTheme } from '../components/ThemeProvider';
import { Palette } from 'lucide-react';

const THEMES = [
  { id: 'default', name: 'Default (Meme Purple)', description: 'Vibrant purple/cyan theme' },
  { id: 'celo', name: 'Celo', description: 'Black & yellow, sharp borders' },
  { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase', name: 'Coinbase', description: 'Navy with Coinbase blue' },
] as const;

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Palette className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Theme Preview</h1>
        </div>

        {/* Theme Selector */}
        <div className="glass-card p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold mb-4">Select Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`
                  p-4 rounded-lg text-left transition-all duration-200
                  ${theme === t.id
                    ? 'bg-primary text-white'
                    : 'bg-surface hover:bg-opacity-80'
                  }
                `}
              >
                <div className="font-bold mb-1">{t.name}</div>
                <div className="text-sm opacity-80">{t.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Color Swatches */}
        <div className="glass-card p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold mb-4">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Background', var: '--color-bg' },
              { name: 'Foreground', var: '--color-fg' },
              { name: 'Primary', var: '--color-primary' },
              { name: 'Accent', var: '--color-accent' },
              { name: 'Surface', var: '--color-surface' },
              { name: 'Border', var: '--color-border' },
              { name: 'Muted', var: '--color-muted' },
              { name: 'Success', var: '--color-success' },
            ].map((color) => (
              <div key={color.var} className="space-y-2">
                <div
                  className="h-20 rounded-lg border border-border"
                  style={{ backgroundColor: `var(${color.var})` }}
                />
                <div className="text-sm font-medium">{color.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Component Examples */}
        <div className="glass-card p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Components</h2>
          <div className="space-y-4">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <div className="glass-card p-4 rounded-lg">Glass Card Example</div>
            <div className="leaderboard-row">Leaderboard Row</div>
          </div>
        </div>
      </div>
    </div>
  );
}
