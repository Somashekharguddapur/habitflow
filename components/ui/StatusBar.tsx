export default function StatusBar({ color = 'text-[var(--text)]' }: { color?: string }) {
  return (
    <div className={`status-bar ${color}`}>
      <span>9:41</span>
      <span>
        <i className="fa-solid fa-signal mr-1"></i>
        <i className="fa-solid fa-wifi mr-1"></i>
        <i className="fa-solid fa-battery-full"></i>
      </span>
    </div>
  );
}
