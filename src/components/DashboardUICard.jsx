

export default function DashboardUICard({ label, value, sector }) {
  return (
    <div className="grid grid-cols-3 p-4 border-b border-slate-800 text-white text-sm">
      <span>{label}</span>
      <span className="font-bold">{value}</span>
      <span className="opacity-70">{sector}</span>
    </div>
  );
}
