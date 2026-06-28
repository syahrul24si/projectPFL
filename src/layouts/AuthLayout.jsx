import { Outlet } from "react-router-dom";
import { Wrench, Shield, Star, Zap } from "lucide-react";

const features = [
  { icon: Shield, text: "Manajemen bengkel yang aman & terpercaya" },
  { icon: Star,   text: "Sistem poin & reward untuk pelanggan setia" },
  { icon: Zap,    text: "Proses servis lebih cepat & terorganisir" },
];

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex">

      {/* ── PANEL KIRI: Branding ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 relative overflow-hidden flex-col justify-between p-12">

        {/* Dekorasi lingkaran latar */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute top-1/3 -right-20 w-72 h-72 bg-white/5 rounded-full" />
        <div className="absolute -bottom-20 left-1/4 w-64 h-64 bg-blue-500/30 rounded-full" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
            <Wrench className="text-yellow-400" size={26} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white leading-none tracking-tight">
              Bengkel<span className="text-yellow-400">Ku</span>
            </h1>
            <p className="text-blue-200 text-xs font-medium mt-0.5">Management System</p>
          </div>
        </div>

        {/* Hero Text */}
        <div className="relative z-10 space-y-6">
          <div>
            <h2 className="text-4xl font-black text-white leading-tight">
              Kelola Bengkel<br />
              <span className="text-yellow-400">Lebih Mudah.</span>
            </h2>
            <p className="text-blue-200 text-base mt-4 leading-relaxed max-w-sm">
              Platform manajemen bengkel all-in-one. Pantau mekanik, sparepart,
              pelanggan, dan transaksi dalam satu dashboard.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Icon size={15} className="text-yellow-400" />
                </div>
                <span className="text-blue-100 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat cards bawah */}
        <div className="relative z-10 grid grid-cols-3 gap-3">
          {[
            { value: "2.4K+", label: "Pelanggan" },
            { value: "98%",   label: "Kepuasan" },
            { value: "50+",   label: "Mekanik" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-blue-200 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PANEL KANAN: Form ── */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-slate-50 px-6 py-12">

        {/* Logo mobile (hanya tampil di layar kecil) */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center">
            <Wrench className="text-yellow-400" size={22} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black text-blue-700">
            Bengkel<span className="text-yellow-400">Ku</span>
          </h1>
        </div>

        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>

    </div>
  );
}
