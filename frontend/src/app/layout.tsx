import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Ommuo - AI Music Generator',
  description: 'Generate professional AI music for commercial distribution. Specializing in Jazz, Bossa Nova, Blues, Lo-fi Hip-hop, and City Pop.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark-950">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e1f23',
              color: '#f6f6f7',
              border: '1px solid #3e4046',
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
