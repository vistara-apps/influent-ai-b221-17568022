import { Inter } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'InfluencerAI - Micro-Influencer Matching',
  description: 'AI-powered micro-influencer matching and campaign management on Base',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
