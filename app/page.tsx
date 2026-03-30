"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StatusBar from '@/components/ui/StatusBar';

export default function SplashAndOnboarding() {
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="flex-1 flex flex-col h-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white relative h-screen">
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="w-[100px] h-[100px] bg-white rounded-3xl flex items-center justify-center mb-6 shadow-2xl">
            <i className="fa-solid fa-leaf text-5xl text-transparent bg-clip-text bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}></i>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight mb-2">HabitFlow</h2>
          <p className="text-lg opacity-90">Build Better Habits Daily</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--surface)] relative h-screen">
      <div className="h-1/2 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400&auto=format&fit=crop')] bg-center bg-cover rounded-b-[40px] relative">
        <StatusBar color="text-white" />
      </div>
      
      <div className="p-8 text-center flex-1 flex flex-col justify-center pb-12">
        <h2 className="text-3xl text-[var(--dark)] mb-2 font-extrabold">Track your routine</h2>
        <p className="text-[var(--text-light)] text-base leading-relaxed">Establish healthy habits and track your daily progress beautifully.</p>
        
        <div className="flex gap-2 justify-center my-6">
          <div className="w-6 h-2 rounded bg-[var(--primary)]"></div>
          <div className="w-2 h-2 rounded-full bg-[var(--border)]"></div>
          <div className="w-2 h-2 rounded-full bg-[var(--border)]"></div>
        </div>

        <button 
          className="btn mt-4" 
          onClick={() => router.push('/login')}
        >
          Get Started <i className="fa-solid fa-arrow-right ml-2"></i>
        </button>
      </div>
    </div>
  );
}
