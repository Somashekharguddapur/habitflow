import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import Sidebar from '@/components/Sidebar';

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: 'HabitFlow Desktop',
  description: 'Smart Daily Habit Tracker with Sidebar',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
      </head>
      <body className={`${outfit.variable} m-0 p-0 w-full min-h-screen bg-[var(--bg)]`}>
        <AuthProvider>
          <div className="app-container flex h-screen w-full bg-[var(--bg)] overflow-hidden">
            <Sidebar />
            <main className="flex-1 h-screen overflow-hidden relative">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
