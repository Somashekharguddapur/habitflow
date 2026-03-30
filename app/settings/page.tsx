"use client"
export default function Settings() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-extrabold text-[var(--dark)] mb-6">Settings Page</h1>
      <div className="bg-[var(--surface)] p-8 rounded-2xl text-center text-[var(--text-light)] shadow-sm">
        <i className="fa-solid fa-gear text-4xl mb-4 opacity-50"></i>
        <h2 className="text-xl font-bold text-[var(--dark)] mb-2">Application Configuration</h2>
        <p>Adjust system preferences and personal account details.</p>
      </div>
    </div>
  )
}
