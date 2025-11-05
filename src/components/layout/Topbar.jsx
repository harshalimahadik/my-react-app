export default function Topbar() {
  return (
    <header className="fixed left-64 right-0 top-0 h-16 bg-[#08101C] border-b border-slate-800 flex items-center justify-between px-6">
      <h2 className="text-white text-lg font-medium">Şirket İçi Karşılaştırma</h2>

      <div className="flex items-center gap-4 text-gray-300">
        <input
          type="text"
          placeholder="Search..."
          className="bg-[#0B1221] px-3 py-1 rounded-lg text-sm border border-slate-700"
        />
        <div className="w-8 h-8 rounded-full bg-gray-600"></div>
      </div>
    </header>
  );
}
