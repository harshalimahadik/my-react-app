import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";


export default function PerformanceChart() {
  const data = [
    { name: "Teknoloji Fonu", value: 14.64 },
    { name: "Global Hisse Senedi", value: 14.64 },
    { name: "Yapı Kredi Fonu", value: 14.64 },
    { name: "Portföy Fonu", value: 14.64 },
    { name: "Sürdürülebilirlik Fonu", value: 14.64 }
  ];

  return (
    <div className="bg-slate-800 p-5 rounded-2xl mt-4">
      <div className="flex gap-3 mb-4 text-xs text-white">
        {["1 week", "1 month", "6 months", "2025", "1 year", "5 years"]?.map(t => (
          <button key={t} className="bg-slate-700 px-2 py-1 rounded-lg" >{t}</button>
        ))}
      </div>
      {data.map((d) => (
        <div key={d.name} className="mb-2">
          <p className="text-slate-300 text-xs mb-1">{d.name}</p>
          <div className="bg-slate-700 h-3 rounded-lg">
            <div className="h-3 rounded-lg bg-blue-500" style={{ width: `${d.value * 5}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}
