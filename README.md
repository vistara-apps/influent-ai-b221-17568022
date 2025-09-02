# Influent AI - AI-Powered Micro-Influencer Matching Platform

Influent AI is a comprehensive platform that connects brands with micro-influencers using advanced AI matching algorithms. The platform enables brands to create campaigns, find the perfect influencers, manage partnerships, and track performance metrics.

## Features

- **AI-Powered Matching**: Advanced algorithms match brands with the perfect micro-influencers based on audience, engagement, and content style.
- **Campaign Management**: Create, manage, and track influencer marketing campaigns from a single dashboard.
- **Blockchain Integration**: Secure payments and contracts using Base blockchain technology.
- **Performance Analytics**: Detailed analytics and reporting for campaign performance, ROI, and engagement metrics.
- **Influencer Discovery**: Browse and filter influencers by category, audience size, engagement rate, and more.
- **Secure Messaging**: Built-in communication tools for brands and influencers.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **AI**: OpenAI API for intelligent matching and analysis
- **Blockchain**: Base (Ethereum L2), wagmi, viem
- **Authentication**: JWT, wallet-based authentication
- **API**: RESTful API with Next.js API routes

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key
- OnchainKit API key (for blockchain integration)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/influent-ai.git
   cd influent-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` to add your API keys and configuration.

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
influent-ai/
├── app/                  # Next.js app directory
│   ├── api/              # API routes
│   ├── components/       # React components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # Service modules
│   ├── types/            # TypeScript type definitions
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout component
│   ├── page.tsx          # Home page component
│   └── providers.tsx     # Context providers
├── docs/                 # Documentation
├── public/               # Static assets
├── .env.example          # Example environment variables
├── next.config.mjs       # Next.js configuration
├── package.json          # Project dependencies
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## API Documentation

The API documentation is available in the [docs/api.md](docs/api.md) file. It provides detailed information about all available endpoints, request/response formats, and authentication requirements.

## Environment Variables

The following environment variables are required:

- `OPENAI_API_KEY`: Your OpenAI API key for AI matching
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key for blockchain integration
- `NEXT_PUBLIC_ALCHEMY_API_KEY`: Your Alchemy API key for blockchain interactions
- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID`: Your WalletConnect project ID

See `.env.example` for all available configuration options.

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [OpenAI](https://openai.com/) for AI capabilities
- [Base](https://base.org/) for blockchain infrastructure
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [wagmi](https://wagmi.sh/) and [viem](https://viem.sh/) for blockchain interactions

