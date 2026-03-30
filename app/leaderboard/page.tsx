"use client";
import StatusBar from '@/components/ui/StatusBar';
import BottomNav from '@/components/ui/BottomNav';

export default function Leaderboard() {
  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative pb-20">
      
      <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] rounded-b-[40px] text-white pb-12 shadow-md relative z-20">
        <StatusBar color="text-white" />
        <h2 className="text-center mb-8 text-2xl font-bold mt-4">Leaderboard</h2>
        
        <div className="flex justify-center gap-4 items-end px-4">
          <div className="flex flex-col items-center w-24">
            <div className="w-[50px] h-[50px] rounded-full border-4 border-[#cbd5e1] bg-[url('https://i.pravatar.cc/150?u=1')] bg-center bg-cover shadow-lg relative bottom-4"></div>
            <div className="font-bold text-sm mt-1">Sarah</div>
            <div className="text-xs min-w-max opacity-90 font-medium">1840 pts</div>
          </div>
          <div className="flex flex-col items-center w-24 relative z-10 scale-110 pb-4">
            <i className="fa-solid fa-crown text-[#fbbf24] text-3xl mb-1 drop-shadow-md"></i>
            <div className="w-[70px] h-[70px] rounded-full border-4 border-[#fbbf24] bg-[url('https://i.pravatar.cc/150?u=2')] bg-center bg-cover shadow-xl"></div>
            <div className="font-bold text-sm mt-3">Alex</div>
            <div className="text-xs min-w-max opacity-90 font-medium bg-black/20 px-2 py-0.5 rounded mt-1">2100 pts</div>
          </div>
          <div className="flex flex-col items-center w-24">
            <div className="w-[50px] h-[50px] rounded-full border-4 border-[#b45309] bg-[url('https://i.pravatar.cc/150?u=3')] bg-center bg-cover shadow-lg relative bottom-4"></div>
            <div className="font-bold text-sm mt-1">Mike</div>
            <div className="text-xs min-w-max opacity-90 font-medium">1650 pts</div>
          </div>
        </div>
      </div>

      <div className="-mt-8 pt-12 flex-1 overflow-y-auto px-6 pb-6 relative z-10 bg-[var(--bg)]">
        {[
          { rank: 4, name: 'Emma', pts: '1420', img: '4' },
          { rank: 5, name: 'David', pts: '1200', img: '5' },
          { rank: 6, name: 'Jessica', pts: '980', img: '6' }
        ].map(user => (
          <div key={user.rank} className="flex items-center p-4 bg-[var(--surface)] rounded-2xl mb-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] gap-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-xl font-extrabold text-[var(--text-light)] w-6 text-center">{user.rank}</div>
            <div className="w-12 h-12 rounded-full bg-center bg-cover shadow-inner" style={{ backgroundImage: `url('https://i.pravatar.cc/150?u=${user.img}')` }}></div>
            <div className="font-bold text-[var(--dark)] flex-1 text-lg">{user.name}</div>
            <div className="font-bold text-[var(--primary)] bg-[#eef2ff] px-3 py-1 rounded-lg text-sm">{user.pts} pts</div>
          </div>
        ))}
      </div>

      <BottomNav active="social" />
    </div>
  );
}
