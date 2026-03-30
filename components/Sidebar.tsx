"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Home Dashboard", href: "/dashboard", icon: "fa-house" },
    { name: "Add Habit Screen", href: "/habits/new", icon: "fa-plus" },
    { name: "Habit List", href: "/habits/list", icon: "fa-list-check" },
    { name: "Daily Tracker", href: "/dashboard", icon: "fa-calendar-day" },
    { name: "Weekly Analytics", href: "/analytics", icon: "fa-chart-pie" },
    { name: "Monthly Analytics", href: "/analytics/monthly", icon: "fa-chart-line" },
    { name: "Streak Tracker", href: "/streaks", icon: "fa-fire" },
    { name: "Profile Page", href: "/profile", icon: "fa-user" },
    { name: "Settings Page", href: "/settings", icon: "fa-gear" },
    { name: "Notifications / Reminders", href: "/notifications", icon: "fa-bell" }
  ];

  // Don't show sidebar on splash/login
  if(pathname === '/' || pathname === '/login') return null;

  return (
    <aside className="w-[300px] h-screen bg-[var(--surface)] border-r border-[var(--border)] flex flex-col z-50 shrink-0">
      <div className="p-6 mb-2 flex items-center gap-3 text-2xl font-extrabold text-[var(--dark)]">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-white text-xl shadow-lg">
          <i className="fa-solid fa-leaf"></i>
        </div>
        HabitFlow
      </div>
      <nav className="flex-1 overflow-y-auto px-4 flex flex-col gap-2 pb-8">
        {links.map((lnk, i) => {
          const active = pathname === lnk.href;
          return (
            <Link key={i} href={lnk.href} className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-semibold transition-all ${active ? 'bg-[var(--primary)] text-white shadow-[0_4px_12px_rgba(99,102,241,0.3)]' : 'text-[var(--text-light)] hover:bg-[var(--bg)] hover:text-[var(--primary)]'}`}>
              <i className={`fa-solid ${lnk.icon} w-6 text-center text-lg ${active ? 'text-white' : 'text-[var(--primary-light)]'}`}></i>
              {lnk.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
