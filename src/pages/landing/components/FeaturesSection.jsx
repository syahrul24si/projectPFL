import { useState } from "react";
import { Users, ClipboardList, Wrench, Package, Star, ChevronRight } from "lucide-react";

const features = [
  {
    icon: Users,
    color:    "bg-blue-100 text-blue-600",
    iconBig:  "bg-blue-600",
    title:    "Customer Management",
    tagline:  "Kelola data pelanggan dengan mudah",
    desc:     "Pantau seluruh data pelanggan dalam satu tempat. Lihat riwayat servis, tier membership, dan informasi kontak secara lengkap.",
    points:   [
      "Data pelanggan terpusat & mudah dicari",
      "Filter pelanggan berdasarkan tier loyalty",
      "Riwayat transaksi lengkap per pelanggan",
      "Edit & kelola data pelanggan langsung dari tabel",
    ],
  },
  {
    icon: ClipboardList,
    color:    "bg-violet-100 text-violet-600",
    iconBig:  "bg-violet-600",
    title:    "Transaction Management",
    tagline:  "Pantau setiap transaksi secara real-time",
    desc:     "Catat, kelola, dan pantau seluruh transaksi servis. Ubah status pengerjaan dan diskon otomatis terhitung sesuai tier member.",
    points:   [
      "Status transaksi: Menunggu, Diproses, Selesai",
      "Diskon otomatis berdasarkan tier pelanggan",
      "Riwayat lengkap semua transaksi",
      "Filter transaksi berdasarkan status & nama",
    ],
  },
  {
    icon: Wrench,
    color:    "bg-emerald-100 text-emerald-600",
    iconBig:  "bg-emerald-600",
    title:    "Mechanic Management",
    tagline:  "Tim mekanik lebih terorganisir",
    desc:     "Kelola data mekanik, spesialis keahlian, dan status kehadiran agar operasional bengkel tetap berjalan optimal setiap hari.",
    points:   [
      "Data lengkap mekanik beserta spesialis",
      "Status: Aktif, Cuti, Nonaktif",
      "Filter mekanik berdasarkan status",
      "Tambah & edit mekanik langsung di dashboard",
    ],
  },
  {
    icon: Package,
    color:    "bg-amber-100 text-amber-600",
    iconBig:  "bg-amber-500",
    title:    "Sparepart Management",
    tagline:  "Stok sparepart selalu terpantau",
    desc:     "Monitor ketersediaan sparepart secara real-time. Status stok otomatis berubah saat pelanggan melakukan pemesanan.",
    points:   [
      "Status stok: Ready, Low Stock, Habis",
      "Tambah & perbarui stok dengan mudah",
      "Member bisa pesan langsung dari aplikasi",
      "Stok berkurang otomatis saat ada pesanan",
    ],
  },
  {
    icon: Star,
    color:    "bg-yellow-100 text-yellow-600",
    iconBig:  "bg-yellow-500",
    title:    "Loyalty System",
    tagline:  "Pelanggan setia semakin diuntungkan",
    desc:     "Tingkatkan retensi pelanggan dengan sistem poin dan tier otomatis. Setiap transaksi memberikan poin yang meningkatkan tier dan diskon.",
    points:   [
      "4 tier: Bronze, Silver, Gold, Platinum",
      "Diskon 5% hingga 20% per tier",
      "1 poin setiap kelipatan Rp 10.000",
      "Tier & poin diperbarui otomatis",
    ],
  },
];

export default function FeaturesSection() {
  const [active, setActive] = useState(0);
  const current = features[active];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Fitur Utama
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Semua yang Kamu Butuhkan<br />
            <span className="text-blue-600">dalam Satu Platform</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Lima fitur utama yang dirancang khusus untuk membantu operasional
            bengkel menjadi lebih efisien dan terstruktur.
          </p>
        </div>

        {/* Desktop: split panel */}
        <div className="hidden lg:grid grid-cols-5 gap-6 mb-10">
          {/* Tab list */}
          <div className="col-span-2 space-y-2">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.title}
                  onClick={() => setActive(i)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left transition ${
                    active === i
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "bg-white hover:bg-blue-50 text-slate-700 border border-slate-100"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    active === i ? "bg-white/20" : f.color
                  }`}>
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className={`font-bold text-sm truncate ${active === i ? "text-white" : "text-slate-900"}`}>
                      {f.title}
                    </p>
                    <p className={`text-xs truncate mt-0.5 ${active === i ? "text-blue-200" : "text-slate-400"}`}>
                      {f.tagline}
                    </p>
                  </div>
                  <ChevronRight size={16} className={`flex-shrink-0 ml-auto ${active === i ? "text-white" : "text-slate-300"}`} />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="col-span-3 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className={`w-14 h-14 ${current.iconBig} rounded-2xl flex items-center justify-center mb-5 shadow-lg`}>
              <current.icon size={26} className="text-white" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 mb-1">{current.title}</h3>
            <p className="text-blue-600 font-semibold text-sm mb-4">{current.tagline}</p>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{current.desc}</p>

            <ul className="space-y-3">
              {current.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-xs font-black">✓</span>
                  </div>
                  <span className="text-slate-700 text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile: card grid biasa */}
        <div className="lg:hidden grid sm:grid-cols-2 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${f.color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-1">{f.title}</h3>
                <p className="text-blue-600 text-xs font-semibold mb-2">{f.tagline}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{f.desc}</p>
                <ul className="space-y-1.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
