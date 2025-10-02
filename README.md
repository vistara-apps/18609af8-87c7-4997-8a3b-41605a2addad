# MemeForge - Base Mini App

Turn trends into viral memes and mint them as NFTs on Base.

## Features

- 🔥 **Trending Memes**: Auto-generated from X trending topics
- ✨ **Custom Creation**: Generate memes from text prompts
- 🏆 **Leaderboard**: Track viral memes by engagement
- 💎 **NFT Minting**: One-click minting on Base L2
- 🎨 **Style Presets**: Dank, wholesome, cringe, minimal

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 via OnchainKit
- **Styling**: Tailwind CSS with custom design system
- **AI Generation**: Replicate Flux + GPT-4 Vision
- **Storage**: IPFS via Pinata
- **Wallets**: Privy embedded wallets

## Getting Started

1. Clone the repository
2. Copy `.env.local.example` to `.env.local`
3. Add your API keys
4. Install dependencies: `npm install`
5. Run development server: `npm run dev`

## Environment Variables

Required API keys:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Coinbase Developer Platform
- `REPLICATE_API_KEY`: AI image generation
- `OPENAI_API_KEY`: GPT-4 Vision for layouts
- `TWITTER_BEARER_TOKEN`: Trending topics
- `PINATA_API_KEY`: IPFS storage
- `TELEGRAM_BOT_TOKEN`: Bot integration

## Theme Support

MemeForge supports multiple blockchain themes:
- Default: Vibrant purple/cyan meme theme
- Celo: Black & yellow with sharp borders
- Solana: Dark purple with magenta accents
- Base: Dark blue with Base blue accents
- Coinbase: Navy with Coinbase blue

Add `?theme=celo` to URL to switch themes.

## Architecture

```
app/
├── components/       # React components
├── page.tsx         # Main app page
├── providers.tsx    # OnchainKit provider
└── globals.css      # Design system

lib/
├── types.ts         # TypeScript interfaces
├── constants.ts     # App constants
└── utils.ts         # Utility functions
```

## License

MIT
