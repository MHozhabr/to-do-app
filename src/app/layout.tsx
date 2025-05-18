
import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Changed from Geist_Sans
import './globals.css';
import { pressStart2P } from '@/lib/fonts';
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ // Changed from geistSans and Geist_Sans
  variable: '--font-inter', // Changed variable name
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Pixel Bloom',
  description: 'Track your habits, todos, and homework with a pixel-art touch!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${pressStart2P.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
