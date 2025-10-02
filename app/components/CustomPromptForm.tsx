'use client';

import { useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';
import { MemeCard } from './MemeCard';

const STYLE_PRESETS = [
  { id: 'dank', label: 'Dank', emoji: '😎' },
  { id: 'wholesome', label: 'Wholesome', emoji: '🥰' },
  { id: 'cringe', label: 'Cringe', emoji: '😬' },
  { id: 'minimal', label: 'Minimal', emoji: '✨' },
];

export function CustomPromptForm() {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('dank');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMemes, setGeneratedMemes] = useState<any[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockMemes = [
        {
          id: '1',
          imageUrl: '/placeholder-meme.png',
          prompt: prompt,
          likes: 0,
          shares: 0,
          mintCount: 0,
        },
        {
          id: '2',
          imageUrl: '/placeholder-meme.png',
          prompt: prompt,
          likes: 0,
          shares: 0,
          mintCount: 0,
        },
        {
          id: '3',
          imageUrl: '/placeholder-meme.png',
          prompt: prompt,
          likes: 0,
          shares: 0,
          mintCount: 0,
        },
        {
          id: '4',
          imageUrl: '/placeholder-meme.png',
          prompt: prompt,
          likes: 0,
          shares: 0,
          mintCount: 0,
        },
      ];
      
      setGeneratedMemes(mockMemes);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Prompt Input Section */}
      <div className="glass-card p-6 rounded-lg">
        <div className="flex items-center gap-2 mb-4">
          <Wand2 className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold">Create Custom Meme</h2>
        </div>

        <div className="space-y-4">
          {/* Text Input */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Describe your meme idea
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Elon holding a pickle on Mars"
              className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-fg placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
            />
          </div>

          {/* Style Presets */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Choose style
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {STYLE_PRESETS.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`
                    px-4 py-3 rounded-lg font-medium transition-all duration-200
                    ${selectedStyle === style.id
                      ? 'bg-primary text-white'
                      : 'bg-surface text-muted hover:bg-opacity-80'
                    }
                  `}
                >
                  <span className="mr-2">{style.emoji}</span>
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 inline mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 inline mr-2" />
                Generate Meme
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Memes */}
      {generatedMemes.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-4">Your Generated Memes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedMemes.map((meme) => (
              <MemeCard key={meme.id} {...meme} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
