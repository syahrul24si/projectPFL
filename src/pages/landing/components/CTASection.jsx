import { Link } from "react-router-dom";
import { ArrowRight, Wrench, UserPlus, LayoutDashboard, TrendingUp } from "lucide-react";

const steps = [
  {
    step:  "01",
    icon:  UserPlus,
    title: "Daftar Akun",
    desc:  "Buat akun gratis dalam beberapa menit. Tidak perlu kartu kredit atau instalasi apapun.",
    color: "bg-blue-600",
  },
  {
    step:  "02",
    icon:  LayoutDashboard,
    title: "Mulai Kelola",
    desc:  "Tambahkan data mekanik, sparepart, dan pelanggan langsung dari dashboard yang intuitif.",
    color: "bg-violet-600",
  },
  {
    step:  "03",
    icon:  TrendingUp,
    title: "Pantau & Tumbuh",
    desc:  "Monitor transaksi, pantau stok, dan lihat pertumbuhan bisnis bengkel kamu secara real-time.",
    color: "bg-emerald-600",
  },
];

export default function CTASection() {
  return (
    <section id="cta" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header cara kerja */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Cara Kerja
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-3">
            Mulai dalam <span className="text-blue-600">3 Langkah Mudah</span>
          </h2>
          <p className="text-slate-500 text-sm">Tidak perlu instalasi. Langsung bisa digunakan dari browser.</p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="relative bg-white rounded-2xl p-7 shadow-sm border border-slate-100 text-center hover:shadow-md hover:-translate-y-1 transition-all">
                {/* Step number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-slate-100 text-slate-500 text-xs font-black px-3 py-1 rounded-full border border-slate-200">
                    LANGKAH {s.step}
                  </span>
                </div>

                <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mx-auto mb-4 mt-3 shadow-md`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-black text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>

                {/* Connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 bg-blue-600 rounded-full items-center justify-center shadow-md">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-3xl px-8 py-14 text-center relative overflow-hidden">
          {/* Dekorasi blob */}
          <div className="absolute -top-14 -left-14 w-52 h-52 bg-white/5 rounded-full" />
          <div className="absolute -bottom-14 -right-14 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center mx-auto mb-6">
              <Wrench size={28} className="text-yellow-400" strokeWidth={2.5} />
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Siap Digitalisasi<br />
              <span className="text-yellow-400">Bengkel Kamu?</span>
            </h2>
            <p className="text-blue-200 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
              Bergabung dengan BengkelKu dan rasakan kemudahan mengelola bengkel
              secara digital. Gratis untuk memulai, tanpa biaya tersembunyi.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/register"
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 active:scale-[0.98] text-slate-900 font-black px-8 py-4 rounded-xl transition shadow-xl shadow-yellow-900/20 text-sm">
                Daftar Sekarang — Gratis <ArrowRight size={16} />
              </Link>
              <Link to="/login"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition text-sm">
                Sudah punya akun? Masuk
              </Link>
            </div>

            <p className="text-blue-300 text-xs mt-6">
              ✓ Gratis selamanya &nbsp;·&nbsp; ✓ Tanpa kartu kredit &nbsp;·&nbsp; ✓ Bisa langsung digunakan
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
