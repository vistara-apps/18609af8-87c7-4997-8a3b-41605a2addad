export interface User {
  telegramId: string;
  walletAddress: string;
  createdAt: Date;
  credits: number;
  tier: 'free' | 'premium';
}

export interface Meme {
  id: string;
  userId: string;
  imageUrl: string;
  prompt: string;
  source: 'trend' | 'custom';
  trendTopic?: string;
  style: 'dank' | 'wholesome' | 'cringe' | 'minimal';
  createdAt: Date;
  engagementScore: number;
  likes: number;
  shares: number;
  mintCount: number;
}

export interface Mint {
  id: string;
  memeId: string;
  userId: string;
  tokenId: string;
  contractAddress: string;
  network: 'base';
  transactionHash: string;
  mintedAt: Date;
  listingPrice?: number;
  isListed: boolean;
}

export interface LeaderboardEntry {
  memeId: string;
  rank: number;
  period: 'daily' | 'weekly' | 'all-time';
  score: number;
  updatedAt: Date;
}

export interface TrendingTopic {
  id: string;
  topic: string;
  count: string;
  fetchedAt: Date;
}
