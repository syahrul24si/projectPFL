import { Link } from "react-router-dom";
import { ArrowRight, Wrench } from "lucide-react";

const steps = [
  { step: "01", title: "Daftar Akun",      desc: "Buat akun gratis hanya dalam beberapa menit." },
  { step: "02", title: "Mulai Kelola",     desc: "Tambahkan data mekanik, sparepart, dan pelanggan." },
  { step: "03", title: "Pantau & Tumbuh",  desc: "Monitor transaksi dan pantau pertumbuhan bisnis dari dashboard." },
];

export default function CTASection() {
  return (
    <section id="cta" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Cara kerja */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Cara Kerja
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-3">
            Mulai dalam <span className="text-blue-600">3 Langkah Mudah</span>
          </h2>
          <p className="text-slate-500 text-sm">Tidak perlu instalasi. Langsung bisa digunakan dari browser.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {steps.map((s, i) => (
            <div key={s.step} className="relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-black text-sm">{s.step}</span>
              </div>
              <h3 className="font-black text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm">{s.desc}</p>

              {/* Panah connector */}
              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white border border-slate-200 rounded-full items-center justify-center">
                  <ArrowRight size={12} className="text-blue-500" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-3xl px-8 py-12 text-center relative overflow-hidden">
          {/* Dekorasi */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full" />
          <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-white/5 rounded-full" />

          <div className="relative z-10">
            <div className="w-14 h-14 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center mx-auto mb-5">
              <Wrench size={26} className="text-yellow-400" strokeWidth={2.5} />
            </div>

            <h2 className="text-3xl font-black text-white mb-3">
              Siap Digitalisasi Bengkel Kamu?
            </h2>
            <p className="text-blue-200 text-sm max-w-md mx-auto mb-8">
              Bergabung dengan BengkelKu dan rasakan kemudahan mengelola bengkel
              secara digital. Gratis untuk memulai.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black px-8 py-3.5 rounded-xl transition shadow-lg text-sm"
              >
                Daftar Sekarang — Gratis <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-3.5 rounded-xl transition text-sm"
              >
                Sudah punya akun? Masuk
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
