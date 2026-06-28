import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Star, Shield, Zap, TrendingUp, Users, CheckCircle } from "lucide-react";

const badges = [
  { icon: Zap,    text: "Proses Cepat",     color: "text-yellow-500" },
  { icon: Shield, text: "Data Aman",         color: "text-emerald-500" },
  { icon: Star,   text: "Sistem Loyalitas",  color: "text-blue-500" },
];

const mockStats = [
  { label: "Pelanggan Aktif", value: "2.4K+", icon: Users },
  { label: "Transaksi",       value: "12K+",  icon: TrendingUp },
  { label: "Tingkat Puas",    value: "98%",   icon: CheckCircle },
];

export default function HeroSection() {
  return (
    <section id="hero" className="pt-24 pb-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── KIRI ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-6 border border-blue-200">
              <Wrench size={12} strokeWidth={2.5} />
              Sistem Manajemen Bengkel Digital
            </div>

            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-5">
              Kelola Bengkel<br />
              Lebih{" "}
              <span className="text-blue-600">Mudah</span>{" "}
              &{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Cerdas</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-300/70 -z-0 rounded" />
              </span>
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-lg">
              BengkelKu adalah platform digital all-in-one untuk mengelola pelanggan,
              transaksi, mekanik, dan sparepart bengkel kamu — dari satu dashboard.
            </p>

            {/* Badge */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {badges.map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm">
                  <Icon size={13} className={color} />
                  {text}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/register"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-blue-200 text-sm">
                Mulai Gratis Sekarang <ArrowRight size={16} />
              </Link>
              <Link to="/login"
                className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 font-bold px-7 py-4 rounded-xl transition text-sm">
                Sudah punya akun?
              </Link>
            </div>

            {/* Mini stat row */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-slate-200">
              {mockStats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={15} className="text-blue-500" />
                  <div>
                    <p className="text-lg font-black text-slate-900 leading-none">{value}</p>
                    <p className="text-xs text-slate-400">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── KANAN: mockup dashboard ── */}
          <div className="relative hidden lg:block">
            {/* Card utama */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/80 p-6 border border-slate-100 relative z-10">

              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Wrench size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-black text-slate-800 text-sm leading-none">BengkelKu</p>
                    <p className="text-xs text-slate-400">Dashboard Admin</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 bg-green-100 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                </span>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "Pelanggan", value: "2.4K", color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Transaksi", value: "12K",  color: "text-violet-600", bg: "bg-violet-50" },
                  { label: "Mekanik",   value: "50+",  color: "text-emerald-600", bg: "bg-emerald-50" },
                ].map((s) => (
                  <div key={s.label} className={`${s.bg} rounded-2xl p-3 text-center`}>
                    <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs font-semibold text-slate-500">Transaksi Mingguan</p>
                  <span className="text-xs text-blue-600 font-bold">↗ +12%</span>
                </div>
                <div className="flex items-end gap-1.5 h-14 bg-slate-50 rounded-xl px-3 py-2">
                  {[35, 55, 40, 75, 50, 65, 90].map((h, i) => (
                    <div key={i} className="flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t ${i === 6 ? "bg-blue-600" : "bg-blue-200"}`}
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabel mini */}
              <div className="border border-slate-100 rounded-xl overflow-hidden mb-4">
                <div className="bg-slate-50 px-3 py-2 flex justify-between">
                  <p className="text-xs font-bold text-slate-600">Order Terbaru</p>
                  <p className="text-xs text-blue-600 font-semibold">Lihat semua →</p>
                </div>
                {[
                  { name: "Budi Santoso",  status: "Selesai",  color: "text-green-600 bg-green-100" },
                  { name: "Andi Pratama",  status: "Diproses", color: "text-yellow-700 bg-yellow-100" },
                  { name: "Rizky Maulana", status: "Menunggu", color: "text-blue-700 bg-blue-100" },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between px-3 py-2 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-700">{row.name}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${row.color}`}>{row.status}</span>
                  </div>
                ))}
              </div>

              {/* Tier banner */}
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

            {/* Floating cards */}
            <div className="absolute -top-5 -right-5 bg-yellow-400 text-slate-900 text-xs font-black px-4 py-2.5 rounded-2xl shadow-xl rotate-3 z-20">
              🎉 Diskon hingga 20%
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 z-20">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Transaksi baru masuk
            </div>

            {/* Background blob dekorasi */}
            <div className="absolute -z-10 top-10 right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />
          </div>

        </div>
      </div>
    </section>
  );
}
