"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StatusBar from '@/components/ui/StatusBar';

const ICONS = ['fa-om', 'fa-person-running', 'fa-book', 'fa-apple-whole', 'fa-moon', 'fa-pen-nib', 'fa-music', 'fa-droplet'];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function AddHabit() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('fa-om');
  const [selectedDays, setSelectedDays] = useState([0,1,2,3,4]); // M-F selected
  const [time, setTime] = useState('07:00');

  const handleCreate = async () => {
    if(!name) return;
    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, icon, target: `Daily at ${time}` })
    });
    router.push('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg)] relative pb-6">
      <StatusBar />
      
      <div className="p-6 flex items-center gap-4 border-b border-[var(--border)] bg-[var(--surface)]">
        <i className="fa-solid fa-xmark text-2xl text-[var(--dark)] cursor-pointer" onClick={() => router.back()}></i>
        <h2 className="text-xl font-bold">Create New Habit</h2>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <div className="input-group">
          <label>Habit Name</label>
          <input type="text" placeholder="e.g. Morning Meditation" value={name} onChange={e => setName(e.target.value)} />
        </div>

        <label className="block mb-2 font-medium text-sm">Choose Icon</label>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {ICONS.map(ic => (
            <div 
              key={ic} 
              onClick={() => setIcon(ic)}
              className={`h-[60px] bg-[var(--surface)] rounded-xl flex items-center justify-center text-2xl cursor-pointer border-2 transition-colors ${icon === ic ? 'border-[var(--primary)] text-[var(--primary)] bg-[#eef2ff]' : 'border-transparent text-[var(--text)]'}`}
            >
              <i className={`fa-solid ${ic}`}></i>
            </div>
          ))}
        </div>

        <label className="block mb-2 font-medium text-sm">Repeat Days</label>
        <div className="flex justify-between mb-6">
          {DAYS.map((day, idx) => {
            const isActive = selectedDays.includes(idx);
            return (
              <div 
                key={idx} 
                onClick={() => {
                  if(isActive) setSelectedDays(selectedDays.filter(d => d !== idx));
                  else setSelectedDays([...selectedDays, idx]);
                }}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer transition-colors ${isActive ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] text-[var(--text-light)]'}`}
              >
                {day}
              </div>
            );
          })}
        </div>

        <div className="input-group">
          <label>Reminder Time</label>
          <input type="time" value={time} onChange={e => setTime(e.target.value)} />
        </div>

        <button className="btn mt-4 shadow-[0_4px_14px_rgba(99,102,241,0.4)]" onClick={handleCreate}>Create Habit</button>
      </div>
    </div>
  );
}
