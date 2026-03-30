"use client";
import StatusBar from '@/components/ui/StatusBar';
import BottomNav from '@/components/ui/BottomNav';

export default function Analytics() {
  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative pb-20">
      <StatusBar />
      
      <div className="header pb-2">
        <h2 className="text-[1.5rem] font-bold text-[var(--dark)]">Analytics</h2>
        <div className="bg-[var(--border)] px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm">
          This Week <i className="fa-solid fa-chevron-down"></i>
        </div>
      </div>

      <div className="px-6 flex-1 overflow-y-auto pt-4">
        <div className="h-[200px] bg-[var(--surface)] rounded-2xl p-4 flex items-end justify-between mb-6 shadow-[0_4px_10px_rgba(0,0,0,0.03)] relative">
          {[
            { day: 'Mon', h: '40%', high: false },
            { day: 'Tue', h: '60%', high: false },
            { day: 'Wed', h: '75%', high: false },
            { day: 'Thu', h: '100%', high: true },
            { day: 'Fri', h: '90%', high: true },
            { day: 'Sat', h: '50%', high: false },
            { day: 'Sun', h: '80%', high: false },
          ].map((bar, i) => (
            <div key={i} className="flex flex-col items-center gap-2 h-full justify-end w-[30px] group cursor-pointer hover:-translate-y-1 transition-transform">
              <div 
                className={`w-full rounded-t-md transition-all duration-500 shadow-sm ${bar.high ? 'bg-[var(--primary)]' : 'bg-[var(--primary-light)]'}`} 
                style={{ height: bar.h }}
              ></div>
              <span className="text-xs text-[var(--text-light)] font-bold group-hover:text-[var(--primary)] transition-colors">{bar.day}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-[var(--border)] p-4 rounded-2xl text-center shadow-sm">
            <h3 className="text-3xl font-extrabold text-[var(--primary)] mb-1">82%</h3>
            <p className="text-xs text-[var(--text-light)] font-medium">Completion Rate</p>
          </div>
          <div className="bg-white border border-[var(--border)] p-4 rounded-2xl text-center shadow-sm">
            <h3 className="text-3xl font-extrabold text-[var(--success)] mb-1">142</h3>
            <p className="text-xs text-[var(--text-light)] font-medium">Total Check-ins</p>
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md border border-white/50 rounded-2xl p-5 mt-6 flex items-center gap-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
          <div className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#16a34a] flex items-center justify-center text-xl shrink-0 shadow-sm">
            <i className="fa-solid fa-arrow-trend-up"></i>
          </div>
          <div>
            <h4 className="text-[var(--dark)] text-lg font-bold mb-1">Looking Good!</h4>
            <p className="text-sm text-[var(--text-light)] leading-snug font-medium">You are 15% more consistent than last week.</p>
          </div>
        </div>
      </div>

      <BottomNav active="stats" />
    </div>
  );
}
