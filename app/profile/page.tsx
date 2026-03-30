"use client";
import StatusBar from '@/components/ui/StatusBar';
import BottomNav from '@/components/ui/BottomNav';
import { useRouter } from 'next/navigation';

export default function Profile() {
  const router = useRouter();

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative pb-20">
      <StatusBar />
      
      <div className="text-center p-8 bg-[var(--surface)] border-b border-[var(--border)] relative shadow-sm">
        <div className="w-[100px] h-[100px] rounded-[32px] border-4 border-white bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop')] bg-center bg-cover mx-auto mb-4 shadow-[0_10px_25px_rgba(0,0,0,0.1)]"></div>
        <h2 className="text-[var(--dark)] text-2xl font-bold">Alex Johnson</h2>
        <p className="text-[var(--text-light)] text-sm mt-1 font-medium">Free Plan • Member since 2026</p>
        
        <div className="mt-6 flex justify-center">
            <button className="btn btn-outline py-2 px-6 w-auto rounded-full text-sm hover:bg-[var(--primary)] hover:text-white transition-colors flex items-center gap-2 font-bold shadow-sm" onClick={() => router.push('/achievements')}>
              <i className="fa-solid fa-medal"></i> View Badges
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[var(--bg)]">
        <div className="px-6 pt-6 pb-2 font-bold text-[var(--text-light)] text-xs uppercase tracking-wider">Preferences</div>
        
        <div className="flex justify-between items-center py-5 px-6 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="flex items-center gap-4 text-[var(--dark)] font-bold text-base">
            <i className="fa-solid fa-bell text-[var(--text-light)] w-5 text-center px-1"></i> Push Notifications
          </div>
          <div className="w-[50px] h-7 bg-[var(--success)] rounded-full relative cursor-pointer shadow-inner">
            <div className="absolute top-[2px] right-[2px] w-6 h-6 bg-white rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.2)]"></div>
          </div>
        </div>
        
        <div className="flex justify-between items-center py-5 px-6 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="flex items-center gap-4 text-[var(--dark)] font-bold text-base">
            <i className="fa-solid fa-moon text-[var(--text-light)] w-5 text-center px-1"></i> Dark Mode
          </div>
          <div className="w-[50px] h-7 bg-[var(--border)] rounded-full relative cursor-pointer shadow-inner">
            <div className="absolute top-[2px] left-[2px] w-6 h-6 bg-white rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.2)]"></div>
          </div>
        </div>

        <div className="px-6 pt-6 pb-2 font-bold text-[var(--text-light)] text-xs uppercase tracking-wider">Account</div>

        <div className="flex justify-between items-center py-5 px-6 bg-[var(--surface)] border-b border-[var(--border)] cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-4 text-[var(--dark)] font-bold text-base">
            <i className="fa-solid fa-shield-halved text-[var(--text-light)] w-5 text-center px-1"></i> Privacy & Security
          </div>
          <i className="fa-solid fa-chevron-right text-[var(--text-light)] text-sm"></i>
        </div>

        <div className="flex justify-between items-center py-5 px-6 bg-[var(--surface)] cursor-pointer hover:bg-red-50 transition-colors" onClick={() => router.push('/')}>
          <div className="flex items-center gap-4 text-[#ef4444] font-bold text-base">
            <i className="fa-solid fa-arrow-right-from-bracket w-5 text-center px-1"></i> Log Out
          </div>
        </div>
      </div>

      <BottomNav active="profile" />
    </div>
  );
}
