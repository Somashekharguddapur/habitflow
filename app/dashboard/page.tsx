"use client";
import useSWR from 'swr';
import { useRouter } from 'next/navigation';
import StatusBar from '@/components/ui/StatusBar';
import BottomNav from '@/components/ui/BottomNav';

type Habit = { id: number, name: string, target: string, icon: string, color: string, bg: string, completed: boolean };

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Dashboard() {
  const router = useRouter();
  
  const { data: habits = [], mutate, isLoading: loading } = useSWR<Habit[]>('/api/habits', fetcher);

  const toggleHabit = async (id: number, currentStatus: boolean) => {
    const updated = !currentStatus;
    
    // Optimistic UI update for snappy feedback
    const optimisticData = habits.map(h => h.id === id ? { ...h, completed: updated } : h);
    mutate(optimisticData, false);
    
    await fetch('/api/habits', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, completed: updated })
    });
    
    // Revalidates data automatically under the hood
    mutate();
  };

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative pb-20">
      <StatusBar />
      
      <div className="header pb-2">
        <div>
          <p className="text-[var(--text-light)] text-sm font-medium">Mon, 15 March</p>
          <h2>Today</h2>
        </div>
        <div className="avatar cursor-pointer" onClick={() => router.push('/profile')}>A</div>
      </div>

      <div className="mx-6 mb-6 p-6 flex justify-between items-center text-white rounded-2xl relative overflow-hidden bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
        <div className="absolute -top-12 -right-12 w-[150px] h-[150px] bg-white/10 rounded-full"></div>
        <div className="z-10">
          <h3 className="text-xl mb-1 font-bold">Great Job, Alex!</h3>
          <p className="text-sm opacity-90">You've completed {completedCount}/{totalCount} habits.</p>
        </div>
        <div className="w-[60px] h-[60px] rounded-full flex items-center justify-center z-10" style={{ background: `conic-gradient(white ${progress}%, rgba(255,255,255,0.2) 0)` }}>
          <span className="bg-[var(--primary)] w-[50px] h-[50px] rounded-full flex items-center justify-center font-bold text-sm">
            {progress}%
          </span>
        </div>
      </div>

      <div className="px-6 mb-4">
        <h3 className="text-lg text-[var(--dark)] font-bold">Your Habits</h3>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {loading ? <p className="text-center text-[var(--text-light)] mt-4">Loading habits...</p> : 
          habits.map(habit => (
          <div key={habit.id} className="flex items-center p-4 bg-[var(--surface)] rounded-2xl mb-4 shadow-sm gap-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => router.push(`/habits/${habit.id}`)}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: habit.bg, color: habit.color }}>
              <i className={`fa-solid ${habit.icon}`}></i>
            </div>
            <div className="flex-1">
              <h4 className="text-[var(--dark)] text-lg font-bold">{habit.name}</h4>
              <p className="text-[var(--text-light)] text-sm">{habit.target}</p>
            </div>
            <div 
              onClick={(e) => { e.stopPropagation(); toggleHabit(habit.id, habit.completed); }}
              className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-colors ${habit.completed ? 'bg-[var(--success)] border-[var(--success)] text-white' : 'border-[var(--border)] text-transparent'}`}
            >
              <i className="fa-solid fa-check text-sm" style={{ opacity: habit.completed ? 1 : 0 }}></i>
            </div>
          </div>
        ))}
      </div>

      <div 
        className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[60px] h-[60px] bg-[var(--dark)] text-white rounded-full flex items-center justify-center text-2xl shadow-xl cursor-pointer hover:scale-105 transition-transform z-40"
        onClick={() => router.push('/habits/new')}
      >
        <i className="fa-solid fa-plus"></i>
      </div>

      <BottomNav active="home" />
    </div>
  );
}
