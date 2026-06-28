import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Star, Shield, Zap } from "lucide-react";

const badges = [
  { icon: Star,   text: "Sistem Loyalitas" },
  { icon: Shield, text: "Data Aman" },
  { icon: Zap,    text: "Proses Cepat" },
];

// Mockup mini card untuk visual hero
const mockStats = [
  { label: "Pelanggan Aktif", value: "2.4K+" },
  { label: "Transaksi",       value: "12K+" },
  { label: "Mekanik",         value: "50+" },
];

export default function HeroSection() {
  return (
    <section id="hero" className="pt-24 pb-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Kiri: teks */}
          <div>
            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-6">
              <Wrench size={13} strokeWidth={2.5} />
              Sistem Manajemen Bengkel Digital
            </div>

            <h1 className="text-5xl font-black text-slate-900 leading-tight mb-5">
              Kelola Bengkel<br />
              Lebih <span className="text-blue-600">Mudah</span> &{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Cerdas</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-300/60 -z-0 rounded" />
              </span>
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-md">
              BengkelKu membantu pemilik bengkel mengelola pelanggan, transaksi,
              mekanik, dan sparepart dalam satu platform yang terintegrasi.
            </p>

            {/* Badge fitur */}
            <div className="flex flex-wrap gap-3 mb-10">
              {badges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-2 rounded-lg shadow-sm">
                  <Icon size={13} className="text-blue-500" />
                  {text}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl transition shadow-lg shadow-blue-200 text-sm"
              >
                Mulai Gratis <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 font-bold px-7 py-3.5 rounded-xl transition text-sm"
              >
                Masuk ke Akun
              </Link>
            </div>
          </div>

          {/* Kanan: mockup dashboard card */}
          <div className="relative hidden lg:block">
            {/* Card utama */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 p-6 border border-slate-100">
              {/* Header card */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Wrench size={15} className="text-white" />
                  </div>
                  <span className="font-black text-slate-800 text-sm">BengkelKu</span>
                </div>
                <span className="text-xs text-green-600 bg-green-100 px-2.5 py-1 rounded-full font-semibold">● Online</span>
              </div>

              {/* Stat mini cards */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {mockStats.map(({ label, value }) => (
                  <div key={label} className="bg-slate-50 rounded-2xl p-3 text-center">
                    <p className="text-xl font-black text-blue-600">{value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              {/* Mini bar chart */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-500 mb-3">Transaksi 7 Hari Terakhir</p>
                <div className="flex items-end gap-2 h-16">
                  {[40, 65, 45, 80, 55, 70, 90].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-lg bg-blue-500"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Tier badge */}
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl px-4 py-3">
                <div>
                  <p className="text-blue-200 text-xs">Tier Member</p>
                  <p className="text-white font-black text-sm">Gold Member</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-200 text-xs">Total Poin</p>
                  <p className="text-yellow-300 font-black text-sm">1.850 poin</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-slate-900 text-xs font-black px-4 py-2 rounded-xl shadow-lg rotate-3">
              🎉 Diskon 15%
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              Transaksi baru masuk
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
