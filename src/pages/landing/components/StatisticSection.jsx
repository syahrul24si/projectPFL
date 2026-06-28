import { Users, ClipboardList, TrendingUp, Star } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "2.400+",
    label: "Pelanggan Terdaftar",
    desc:  "Member aktif yang menggunakan sistem loyalty BengkelKu",
    color: "bg-blue-600",
  },
  {
    icon: ClipboardList,
    value: "12.000+",
    label: "Transaksi Tercatat",
    desc:  "Total transaksi servis yang berhasil dikelola secara digital",
    color: "bg-violet-600",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Tingkat Kepuasan",
    desc:  "Pemilik bengkel yang puas setelah beralih ke sistem digital",
    color: "bg-emerald-600",
  },
  {
    icon: Star,
    value: "50+",
    label: "Mekanik Terkelola",
    desc:  "Data mekanik yang terorganisir dengan spesialis dan status kehadiran",
    color: "bg-amber-500",
  },
];

export default function StatisticSection() {
  return (
    <section id="statistics" className="py-16 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 relative overflow-hidden">
      {/* Dekorasi */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-full mb-4 border border-white/20">
            Keunggulan Sistem
          </div>
          <h2 className="text-3xl font-black text-white mb-3">
            Mengapa BengkelKu Lebih Baik<br />
            <span className="text-yellow-400">dari Sistem Manual?</span>
          </h2>
          <p className="text-blue-200 text-sm max-w-lg mx-auto">
            Data nyata yang membuktikan efisiensi pengelolaan bengkel secara digital
            dibandingkan pencatatan konvensional.
          </p>
        </div>

        {/* Stat grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {stats.map(({ icon: Icon, value, label, desc, color }) => (
            <div key={label}
              className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition text-center">
              <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <Icon size={22} className="text-white" />
              </div>
              <p className="text-4xl font-black text-white mb-1">{value}</p>
              <p className="text-yellow-300 font-bold text-sm mb-2">{label}</p>
              <p className="text-blue-200 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Perbandingan manual vs digital */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Manual */}
          <div className="bg-white/10 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-red-500/30 rounded-xl flex items-center justify-center">
                <span className="text-base">❌</span>
              </div>
              <h4 className="font-black text-white">Sistem Manual (Sebelum)</h4>
            </div>
            <ul className="space-y-3">
              {[
                "Pencatatan di buku/kertas yang mudah hilang",
                "Tidak bisa cek data dari jarak jauh",
                "Stok sparepart sering tidak akurat",
                "Tidak ada reward untuk pelanggan setia",
                "Laporan harus dibuat manual setiap hari",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-blue-200">
                  <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Digital */}
          <div className="bg-white/10 rounded-2xl p-6 border border-white/20 ring-2 ring-yellow-400/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-500/30 rounded-xl flex items-center justify-center">
                <span className="text-base">✅</span>
              </div>
              <h4 className="font-black text-white">
                BengkelKu (Sesudah)
                <span className="ml-2 text-xs bg-yellow-400 text-slate-900 px-2 py-0.5 rounded-full font-bold">Rekomendasi</span>
              </h4>
            </div>
            <ul className="space-y-3">
              {[
                "Data tersimpan aman di cloud, bisa diakses kapan saja",
                "Monitor bengkel real-time dari mana saja",
                "Status stok otomatis: Ready, Low Stock, Habis",
                "Sistem poin & tier Bronze hingga Platinum",
                "Dashboard analitik tersedia otomatis setiap saat",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-blue-100">
                  <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
