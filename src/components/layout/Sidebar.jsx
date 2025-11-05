export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#08101C] border-r border-slate-800 fixed top-0 bottom-0 p-4 text-gray-300">
      <div className="text-xl font-bold mb-8">Finicify</div>

      <nav className="space-y-3 text-sm">
        <p className="text-gray-500 uppercase text-xs mb-2">Menu</p>
        <div className="space-y-2">
          <button className="w-full text-left hover:text-white">Anasayfa</button>
          <button className="w-full text-left hover:text-white">Hisse Senetleri</button>
        </div>

        <p className="text-gray-500 uppercase text-xs mt-6 mb-2">Yatırım Fonları</p>
        <div className="space-y-2">
          <button className="w-full text-left hover:text-white">Fon Analizi</button>
          <button className="w-full text-left hover:text-white">
            Şirket Karşılaştırma
          </button>
        </div>
      </nav>
    </aside>
  );
}
