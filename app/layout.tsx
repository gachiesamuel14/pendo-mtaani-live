import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pendo Mtaani | Location-Based Dating for Kenya',
  description: 'Connect with nearby people in Kenya. Find love in your neighborhood — Nairobi, Mombasa, Kisumu and beyond.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
