import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nawapat Thamchob | Enterprise Architect & AI Systems Strategist',
  description: 'Architecting adaptive enterprise systems that shift from rigid instructions to intelligent, living assets. Expert consultation in systems thinking and AI execution.',
  metadataBase: new URL('https://nawapat.tech'),
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="bg-white text-[#1A1A1A] font-sans antialiased min-h-screen selection:bg-[#002147] selection:text-white">
        {children}
      </body>
    </html>
  );
}
