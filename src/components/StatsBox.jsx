

export default function StatsBox({ title, value }) {
  return (
    <div className="bg-[#1E293B] rounded-xl p-6 min-w-[200px] flex flex-col items-center">
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-gray-100 text-xl font-bold mt-2">{value}</h3>
    </div>
  );
}
