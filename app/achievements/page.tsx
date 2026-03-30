"use client";
import StatusBar from '@/components/ui/StatusBar';
import { useRouter } from 'next/navigation';

export default function Achievements() {
  const router = useRouter();
  const badges = [
    { icon: '🔥', title: 'First Step', desc: 'Started an intent', locked: false },
    { icon: '⭐', title: '7 Day Streak', desc: 'Perfect week', locked: false },
    { icon: '💧', title: 'Hydrated', desc: 'Water habit done', locked: false },
    { icon: '📚', title: 'Bookworm', desc: 'Read 10 times', locked: false },
    { icon: '🏆', title: 'Champion', desc: '30 Day Streak', locked: true },
    { icon: '🏃', title: 'Athlete', desc: '100 Workouts', locked: true },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative">
      <StatusBar />
      
      <div className="header pb-2 flex items-center gap-4">
        <i className="fa-solid fa-arrow-left text-xl cursor-pointer text-[var(--dark)]" onClick={() => router.back()}></i>
        <h2 className="text-[1.5rem] font-bold text-[var(--dark)] flex-1">Badges</h2>
        <div className="text-[var(--primary)] font-bold text-sm bg-[#eef2ff] px-3 py-1.5 rounded-full">8/24 Unlocked</div>
      </div>

      <div className="grid grid-cols-2 gap-4 px-6 mt-4 flex-1 overflow-y-auto pb-8">
        {badges.map((b, i) => (
          <div key={i} className={`bg-[var(--surface)] p-6 rounded-2xl text-center shadow-[0_4px_10px_rgba(0,0,0,0.03)] transition-transform hover:-translate-y-1 cursor-pointer ${b.locked ? 'opacity-50 grayscale' : ''}`}>
            <div className="text-5xl mb-3 drop-shadow-sm">{b.icon}</div>
            <div className="font-bold text-[var(--dark)] mb-1">{b.title}</div>
            <div className="text-xs text-[var(--text-light)] font-medium leading-tight">{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
