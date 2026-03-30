import Link from 'next/link';

export default function BottomNav({ active }: { active: 'home' | 'stats' | 'social' | 'profile' }) {
  return (
    <div className="bottom-nav absolute bottom-0 w-full z-50 bg-[var(--surface)]">
      <Link href="/dashboard" className={`nav-item ${active === 'home' ? 'active' : ''}`}>
        <i className="fa-solid fa-house"></i>
        <span>Home</span>
      </Link>
      <Link href="/analytics" className={`nav-item ${active === 'stats' ? 'active' : ''}`}>
        <i className="fa-solid fa-chart-pie"></i>
        <span>Stats</span>
      </Link>
      <Link href="/leaderboard" className={`nav-item ${active === 'social' ? 'active' : ''}`}>
        <i className="fa-solid fa-user-group"></i>
        <span>Social</span>
      </Link>
      <Link href="/profile" className={`nav-item ${active === 'profile' ? 'active' : ''}`}>
        <i className="fa-solid fa-user"></i>
        <span>Profile</span>
      </Link>
    </div>
  );
}
