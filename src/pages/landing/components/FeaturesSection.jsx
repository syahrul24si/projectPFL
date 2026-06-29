import { Star, ClipboardList, Package, Wrench, CheckCircle, ChevronRight } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon:    Wrench,
    color:   "bg-blue-100 text-blue-600",
    iconBig: "bg-blue-600",
    title:   "Mekanik Berpengalaman",
    tagline: "Ditangani tenaga ahli bersertifikat",
    desc:    "Semua mekanik kami telah berpengalaman minimal 5 tahun dan sudah melewati pelatihan kompetensi. Kendaraanmu ditangani dengan serius.",
    points: [
      "Spesialis mesin, kelistrikan, body repair",
      "Diagnosa akurat sebelum pengerjaan",
      "Penjelasan kondisi kendaraan yang jelas",
      "Pengerjaan teliti dan penuh tanggung jawab",
    ],
  },
  {
    icon:    Package,
    color:   "bg-amber-100 text-amber-600",
    iconBig: "bg-amber-500",
    title:   "Sparepart Berkualitas",
    tagline: "OEM & aftermarket terpercaya",
    desc:    "Kami hanya menggunakan sparepart dari merek-merek terpercaya yang sudah teruji kualitas dan ketahanannya di berbagai kondisi jalan.",
    points: [
      "Sparepart OEM dan aftermarket terpilih",
      "Harga komponen diinformasikan di awal",
      "Tidak ada penggantian komponen sepihak",
      "Garansi komponen ikut garansi pengerjaan",
    ],
  },
  {
    icon:    ClipboardList,
    color:   "bg-emerald-100 text-emerald-600",
    iconBig: "bg-emerald-600",
    title:   "Harga Transparan",
    tagline: "Estimasi biaya sebelum servis dimulai",
    desc:    "Sebelum pengerjaan dimulai, kami selalu memberikan estimasi biaya secara rinci. Tidak ada biaya tambahan yang tidak disepakati.",
    points: [
      "Estimasi biaya diberikan di awal",
      "Rincian biaya jasa dan sparepart terpisah",
      "Persetujuan pelanggan sebelum dikerjakan",
      "Tidak ada biaya tersembunyi",
    ],
  },
  {
    icon:    CheckCircle,
    color:   "bg-violet-100 text-violet-600",
    iconBig: "bg-violet-600",
    title:   "Garansi Pengerjaan",
    tagline: "Jaminan kualitas 30 hari",
    desc:    "Setiap pekerjaan servis di BengkelKu dijamin selama 30 hari. Jika ada masalah terkait pengerjaan, kami tangani tanpa biaya tambahan.",
    points: [
      "Garansi pengerjaan 30 hari",
      "Pengecekan ulang sebelum diserahkan",
      "Komplain ditangani dengan cepat",
      "Kepuasan pelanggan prioritas utama",
    ],
  },
  {
    icon:    Star,
    color:   "bg-yellow-100 text-yellow-600",
    iconBig: "bg-yellow-500",
    title:   "Program Loyalty Member",
    tagline: "Servis lebih hemat setiap kunjungan",
    desc:    "Daftar member gratis dan kumpulkan poin setiap servis. Semakin banyak servis, tier naik dan diskon makin besar hingga 20%.",
    points: [
      "Daftar gratis, langsung aktif",
      "Poin otomatis setiap transaksi selesai",
      "4 tier: Bronze, Silver, Gold, Platinum",
      "Diskon 5%–20% per kunjungan",
    ],
  },
];

export default function FeaturesSection() {
  const [active, setActive] = useState(0);
  const current = features[active];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Mengapa BengkelKu
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Yang Membuat BengkelKu<br />
            <span className="text-blue-600">Berbeda dari Bengkel Lain</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Lima pilar utama yang menjadi komitmen kami dalam memberikan
            pengalaman servis terbaik untuk kamu.
          </p>
        </div>

        {/* Desktop: split panel */}
        <div className="hidden lg:grid grid-cols-5 gap-6 mb-10">
          <div className="col-span-2 space-y-2">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <button key={f.title} onClick={() => setActive(i)}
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

        {/* Mobile: card grid */}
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
