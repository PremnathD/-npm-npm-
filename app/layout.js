import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'SwapKaro - India\'s Peer-to-Peer Swap Marketplace',
  description: 'Exchange items you don\'t need for things you want. Safe, easy, and free barter marketplace for India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background antialiased">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
