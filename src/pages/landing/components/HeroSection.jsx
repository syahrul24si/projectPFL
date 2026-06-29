import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Star, Shield, Clock, Users, CheckCircle, MapPin } from "lucide-react";

const badges = [
  { icon: Clock,  text: "Buka Setiap Hari",    color: "text-yellow-500" },
  { icon: Shield, text: "Garansi Pengerjaan",   color: "text-emerald-500" },
  { icon: Star,   text: "Loyalty Member",       color: "text-blue-500" },
];

const stats = [
  { label: "Pelanggan Puas",   value: "2.4K+", icon: Users },
  { label: "Servis Selesai",   value: "12K+",  icon: CheckCircle },
  { label: "Tahun Pengalaman", value: "10+",   icon: Wrench },
];

export default function HeroSection() {
  return (
    <section id="hero" className="pt-24 pb-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── KIRI ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-6 border border-blue-200">
              <MapPin size={12} strokeWidth={2.5} />
              Bengkel Terpercaya di Pekanbaru
            </div>

            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-5">
              Servis Kendaraan<br />
              <span className="text-blue-600">Cepat</span>,{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Tepat</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-300/70 -z-0 rounded" />
              </span>{" "}
              & Terjamin
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-lg">
              BengkelKu hadir dengan mekanik berpengalaman, peralatan modern,
              dan harga transparan. Kendaraan kamu kami rawat seperti milik sendiri.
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
                Daftar Member Sekarang <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 font-bold px-7 py-4 rounded-xl transition text-sm">
                Lihat Layanan
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-slate-200">
              {stats.map(({ label, value, icon: Icon }) => (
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

          {/* ── KANAN: visual bengkel ── */}
          <div className="relative hidden lg:block">
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/80 p-6 border border-slate-100 relative z-10">

              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Wrench size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-black text-slate-800 text-sm leading-none">BengkelKu</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin size={10} /> Pekanbaru, Riau
                    </p>
                  </div>
                </div>
                <span className="text-xs text-green-600 bg-green-100 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Buka Sekarang
                </span>
              </div>

              {/* Layanan tersedia */}
              <p className="text-xs font-bold text-slate-500 mb-3">Layanan Tersedia Hari Ini</p>
              <div className="grid grid-cols-2 gap-2 mb-5">
                {[
                  { name: "Ganti Oli",    price: "Rp 85.000",  color: "bg-amber-50 text-amber-700",   dot: "bg-amber-400" },
                  { name: "Tune Up",      price: "Rp 175.000", color: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-400" },
                  { name: "Servis Mesin", price: "Rp 350.000", color: "bg-blue-50 text-blue-700",     dot: "bg-blue-400" },
                  { name: "Spooring",     price: "Rp 120.000", color: "bg-violet-50 text-violet-700", dot: "bg-violet-400" },
                ].map((s) => (
                  <div key={s.name} className={`${s.color} rounded-xl px-3 py-2.5 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 ${s.dot} rounded-full`} />
                      <span className="text-xs font-semibold">{s.name}</span>
                    </div>
                    <span className="text-xs font-bold">{s.price}</span>
                  </div>
                ))}
              </div>

              {/* Mekanik aktif */}
              <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                <p className="text-xs font-bold text-slate-500 mb-3">Mekanik Bertugas</p>
                <div className="space-y-2">
                  {[
                    { name: "Andi Pratama",  spesialis: "Mesin",       status: "Aktif",   color: "bg-blue-500" },
                    { name: "Deni Saputra",  spesialis: "Kelistrikan", status: "Aktif",   color: "bg-emerald-500" },
                    { name: "Fajar Nugroho", spesialis: "General",     status: "Aktif",   color: "bg-amber-500" },
                  ].map((m) => (
                    <div key={m.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 ${m.color} rounded-full flex items-center justify-center`}>
                          <span className="text-white text-xs font-black">{m.name[0]}</span>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">{m.name}</p>
                          <p className="text-xs text-slate-400">{m.spesialis}</p>
                        </div>
                      </div>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tier member */}
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl px-4 py-3">
                <div>
                  <p className="text-blue-200 text-xs">Program Member</p>
                  <p className="text-white font-black text-sm">Diskon s/d 20%</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-200 text-xs">Tier</p>
                  <p className="text-yellow-300 font-black text-sm">Bronze – Platinum</p>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-5 -right-5 bg-yellow-400 text-slate-900 text-xs font-black px-4 py-2.5 rounded-2xl shadow-xl rotate-3 z-20">
              🎉 Diskon hingga 20%
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 z-20">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              3 Antrian Aktif
            </div>
            <div className="absolute -z-10 top-10 right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />
          </div>

        </div>
      </div>
    </section>
  );
}
