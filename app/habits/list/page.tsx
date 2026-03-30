"use client"
export default function HabitList() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-extrabold text-[var(--dark)] mb-6">Habit List</h1>
      <div className="bg-[var(--surface)] p-8 rounded-2xl text-center text-[var(--text-light)] shadow-sm">
        <i className="fa-solid fa-list-check text-4xl mb-4 opacity-50"></i>
        <h2 className="text-xl font-bold text-[var(--dark)] mb-2">Detailed List View</h2>
        <p>View your full history and modify active habits.</p>
      </div>
    </div>
  )
}
