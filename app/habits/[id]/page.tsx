"use client";
import { useRouter } from 'next/navigation';
import StatusBar from '@/components/ui/StatusBar';

export default function HabitDetail() {
  const router = useRouter();

  const days = Array(31).fill(null).map((_, i) => {
    if(i < 2) return 'empty';
    if(i === 5) return 'missed';
    if(i > 16) return 'future';
    return 'done';
  });

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--surface)] relative overflow-hidden">
      <div className="pt-8 px-6 pb-12 bg-gradient-to-br from-[#10b981] to-[#059669] text-white text-center">
        <StatusBar color="text-white" />
        <div className="flex justify-between mt-4 mb-8">
          <i className="fa-solid fa-arrow-left text-xl cursor-pointer" onClick={() => router.back()}></i>
          <i className="fa-solid fa-pen text-xl cursor-pointer"></i>
        </div>
        <i className="fa-solid fa-leaf text-5xl mb-4 opacity-100"></i>
        <h2 className="text-3xl font-bold mb-2">Morning Walk</h2>
        <p className="opacity-90">Daily at 7:00 AM</p>
      </div>

      <div className="bg-[var(--surface)] rounded-t-[32px] -mt-5 p-6 flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[var(--bg)] p-4 rounded-2xl text-center">
            <h3 className="text-3xl font-bold text-[var(--dark)]">14</h3>
            <p className="text-xs text-[var(--text-light)] mt-1 font-medium">Current Streak</p>
          </div>
          <div className="bg-[var(--bg)] p-4 rounded-2xl text-center">
            <h3 className="text-3xl font-bold text-[var(--dark)]">26</h3>
            <p className="text-xs text-[var(--text-light)] mt-1 font-medium">Best Streak</p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[var(--dark)] mb-4">March 2026</h3>
        
        <div className="grid grid-cols-7 gap-2 text-center text-sm mb-6">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => <div key={d} className="text-[var(--text-light)] font-semibold mb-2">{d}</div>)}
          
          {days.map((status, i) => {
            let className = "aspect-square flex items-center justify-center rounded-xl bg-[#f1f5f9]";
            let textClass = "";
            let text = i - 1; 
            
            if(status === 'done') {
              className += " bg-[var(--success)] shadow-sm";
              textClass = "text-white font-bold";
            } else if (status === 'missed') {
              className += " bg-[#fee2e2]";
              textClass = "text-[#ef4444] font-bold";
            } else if (status === 'empty') {
              text = -1;
              className = "aspect-square opacity-0"; 
            }

            return (
              <div key={i} className={className}>
                {text > 0 ? <span className={textClass}>{text}</span> : null}
              </div>
            );
          })}
        </div>

        <button className="btn btn-outline mt-4 w-full flex items-center justify-center gap-2 font-bold py-4">
          <i className="fa-solid fa-pause"></i> Pause Habit
        </button>
      </div>
    </div>
  );
}
