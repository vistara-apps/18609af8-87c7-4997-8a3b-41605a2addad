export const MINTING_COST = 0.5; // USD
export const MARKETPLACE_FEE = 0.05; // 5%
export const FREE_MEME_QUOTA = 5; // per day
export const PREMIUM_SUBSCRIPTION_COST = 5; // USD per month

export const STYLE_PRESETS = {
  dank: {
    id: 'dank',
    label: 'Dank',
    emoji: '😎',
    description: 'Classic internet meme style',
  },
  wholesome: {
    id: 'wholesome',
    label: 'Wholesome',
    emoji: '🥰',
    description: 'Heartwarming and positive',
  },
  cringe: {
    id: 'cringe',
    label: 'Cringe',
    emoji: '😬',
    description: 'Awkwardly funny',
  },
  minimal: {
    id: 'minimal',
    label: 'Minimal',
    emoji: '✨',
    description: 'Clean and simple',
  },
} as const;

export const ENGAGEMENT_WEIGHTS = {
  like: 1,
  share: 3,
  mint: 5,
} as const;
