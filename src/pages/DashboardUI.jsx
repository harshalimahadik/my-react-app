import { useState } from "react"
import { Search, Bell, User, ChevronDown } from "lucide-react"
import PerformanceChart from "../components/PerformanceChart"

export default function FinicifyDashboard() {
  const [selectedTab, setSelectedTab] = useState("company")

  return (
    <div className="flex bg-[#0c1220] text-white min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 p-4 bg-[#0e1526]">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded bg-blue-500" />
          <h1 className="font-bold text-xl">finicify</h1>
        </div>

        <nav className="space-y-2 text-sm">
          <p className="opacity-70 mb-1">Anasayfa</p>
          <p className="opacity-70 mb-1">Hisse Senetleri</p>
          <p className="text-blue-400">Yatırım Fonları</p>

          <div className="ml-2 space-y-1 opacity-60">
            <p>Yatırım Fonları Detaylı Analiz</p>
            <p>Yıldız/Derecelendirme</p>
            <p>PYŞ-Şirket Bazlı Analiz</p>
            <p>Sektör Risk Analizi</p>
            <p>Yatırım Fonu Karşılaştırmalı Risk Analizi</p>
            <p>Model Portföy Özelleştirme</p>
            <p>Yatırım Fonu Karşılaştırmalı Analiz</p>
            <p>Portföy Dağılım Analizi</p>
            <p>PYŞ/Şemsiye Karşılaştırmalı Analiz</p>
            <p>Fon Model Portföy Oluşturma/Optimizasyon</p>
          </div>

          <p className="mt-4 opacity-70">Kripto</p>
          <p className="opacity-70">Emtia</p>
          <p className="opacity-70">Tahvil</p>
          <p className="opacity-70">Forex</p>
          <p className="opacity-70 mt-4">Finicify AI</p>
          <p className="opacity-70">Hesap Makinesi</p>
          <p className="opacity-70">Raporlama</p>

          <p className="opacity-70 mt-6">Ayarlar</p>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 space-y-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 bg-[#111a31] px-3 py-2 rounded-xl w-72">
            <Search size={18} className="opacity-50" />
            <input className="bg-transparent outline-none text-sm w-full" placeholder="Search" />
          </div>

          <div className="flex items-center gap-4">
            <Bell size={20} className="opacity-60" />
            <User size={24} className="opacity-80" />
            <div className="flex items-center gap-2">
              <span>John Doe</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        {/* Page Title */}
        <h2 className="text-2xl font-bold">Şirket içi karşılaştırma</h2>

        {/* Tabs */}
        <div className="flex gap-3 text-sm">
          <button className={`px-4 py-2 rounded-full border ${selectedTab === "sector" ? "bg-blue-600" : "border-white/20"}`} onClick={() => setSelectedTab("sector")}>Şirket Sektörü ile Karşılaştırma</button>
          <button className={`px-4 py-2 rounded-full border ${selectedTab === "company" ? "bg-cyan-500 text-black" : "border-white/20"}`} onClick={() => setSelectedTab("company")}>Şirketin Fonlarının Kendi İçinde Karşılaştırma</button>
        </div>

        {/* Select & Description */}
        <div className="bg-[#0f1a32] p-4 rounded-xl text-sm opacity-80">
          Şirket Seçimi: Belirli bir portföy yönetim şirketinin fonlarını detaylı olarak analiz edin.
        </div>

        <div className="bg-[#0f1a32] p-4 rounded-xl">
          <p className="text-sm opacity-70 mb-2">Analiz Edilecek Şirket</p>
          <select className="bg-[#101c34] p-3 rounded-xl w-full outline-none text-sm">
            <option>INVEO PORTFOY YÖNETİMİ A.Ş.</option>
          </select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            {label:"Toplam Fon Sayısı", value:"75"},
            {label:"Toplam Yönetilen Varlık Büyüklüğü", value:"75.7B TL"},
            {label:"Ortalama Yönetim Ücreti", value:"2.03%"},
            {label:"Ortalama 1 Yıl Getiri", value:"23.61%"},
          ].map((i, idx) => (
            <div key={idx} className="bg-[#0f1a32] p-6 rounded-xl">
              <p className="text-sm opacity-60">{i.label}</p>
              <h3 className="text-2xl font-bold mt-2">{i.value}</h3>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#0f1a32] rounded-xl p-4n  overflow-hidden">
          <p className="font-semibold mb-3">Şirket Bazlı Karşılaştırma</p>
          <table className="w-full text-sm opacity-80">
            <thead className="border-b border-white/10">
              <tr>
                <th className="py-2 text-left">Kurucu</th>
                <th>Fon Sayısı</th>
                <th>Toplam Büyüklük (TL)</th>
                <th>Ortalama 1Y Getiri (%)</th>
                <th>Ortalama Ücret (%)</th>
                <th>Ortalama Volatilite (%)</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="text-center border-b border-white/5">
                  <td className="py-2 text-left">Yapı Kredi Portföy Yönetimi A.Ş.</td>
                  <td>12</td><td>34.53</td><td>23.53</td><td>23.24</td><td>23.14</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        

        <PerformanceChart/>
      </main>
    </div>
  )
}
