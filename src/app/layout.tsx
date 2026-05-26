import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sandwiches – Fresh Food Delivered to Your Door',
  description:
    'Order delicious sandwiches, burgers, and fresh food delivered fast to your doorstep. Download the Sandwiches app for Android and start ordering now.',
  keywords: ['food delivery', 'sandwiches', 'order food online', 'food app'],
  openGraph: {
    title: 'Sandwiches – Fresh Food Delivered to Your Door',
    description: 'Order fresh food delivered fast. Download the Sandwiches app now.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
