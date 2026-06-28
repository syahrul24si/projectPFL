import { Users, ClipboardList, Wrench, Package, Star } from "lucide-react";

const features = [
  {
    icon: Users,
    color:  "bg-blue-100 text-blue-600",
    title:  "Customer Management",
    desc:   "Kelola data pelanggan secara terpusat. Lihat riwayat servis, membership tier, dan informasi kontak dalam satu tampilan.",
    points: ["Data pelanggan terpusat", "Filter berdasarkan tier", "Riwayat transaksi member"],
  },
  {
    icon: ClipboardList,
    color:  "bg-violet-100 text-violet-600",
    title:  "Transaction Management",
    desc:   "Catat dan pantau seluruh transaksi servis. Ubah status pengerjaan dari pending hingga selesai dengan mudah.",
    points: ["Status transaksi real-time", "Kalkulasi diskon otomatis", "Riwayat lengkap transaksi"],
  },
  {
    icon: Wrench,
    color:  "bg-emerald-100 text-emerald-600",
    title:  "Mechanic Management",
    desc:   "Kelola data mekanik bengkel, spesialis keahlian, dan status kehadiran agar operasional tetap berjalan lancar.",
    points: ["Data mekanik terstruktur", "Filter status mekanik", "Detail profil mekanik"],
  },
  {
    icon: Package,
    color:  "bg-amber-100 text-amber-600",
    title:  "Sparepart Management",
    desc:   "Monitor stok sparepart secara real-time. Dapatkan notifikasi ketika stok hampir habis untuk mencegah kehabisan.",
    points: ["Monitoring stok real-time", "Status Ready / Low Stock / Habis", "CRUD data sparepart"],
  },
  {
    icon: Star,
    color:  "bg-yellow-100 text-yellow-600",
    title:  "Loyalty System",
    desc:   "Tingkatkan retensi pelanggan dengan sistem poin dan tier otomatis. Setiap transaksi memberikan poin yang bisa meningkatkan tier.",
    points: ["4 tier: Bronze hingga Platinum", "Diskon otomatis per tier", "Akumulasi poin per transaksi"],
  },
];

export default function FeaturesSection() {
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
          <p className="text-slate-500 max-w-xl mx-auto">
            Lima fitur utama yang dirancang khusus untuk membantu operasional bengkel
            menjadi lebih efisien dan terstruktur.
          </p>
        </div>

        {/* Grid fitur */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, index) => {
            const Icon = f.icon;
            // Card ke-5 (Loyalty) center di baris terakhir lg
            const isLast = index === features.length - 1;
            return (
              <div
                key={f.title}
                className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all group ${
                  isLast ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${f.color}`}>
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-black text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{f.desc}</p>

                <ul className="space-y-2">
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
