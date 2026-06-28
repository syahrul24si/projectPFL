import { Bell, Mail, Search, ChevronDown, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

// Ambil inisial dari nama untuk avatar fallback
function getInitials(name) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// Sapaan berdasarkan jam
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export default function Header() {
  const { profile } = useAuth();
  const navigate    = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotif,    setShowNotif]    = useState(false);

  const displayName = profile?.full_name || "Admin";
  const role        = profile?.role === "admin" ? "Administrator" : profile?.role || "User";
  const initials    = getInitials(profile?.full_name);

  // Warna avatar berdasarkan inisial agar konsisten per user
  const avatarColors = [
    "bg-blue-500", "bg-violet-500", "bg-emerald-500",
    "bg-amber-500", "bg-rose-500", "bg-cyan-500",
  ];
  const colorIndex  = (profile?.full_name?.charCodeAt(0) || 0) % avatarColors.length;
  const avatarColor = avatarColors[colorIndex];

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  // Tanggal hari ini
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 ml-64 bg-white border-b border-slate-200 px-8 h-[72px] flex items-center justify-between shadow-sm">

      {/* ── KIRI: Sapaan ── */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            {getGreeting()}, <span className="text-blue-600">{displayName}</span> 👋
          </h2>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">{today}</p>
      </div>

      {/* ── KANAN: Actions ── */}
      <div className="flex items-center gap-3">

        {/* Search bar */}
        <div className="flex items-center gap-2.5 bg-slate-100 hover:bg-slate-200/70 transition rounded-xl px-4 h-10 w-72">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Cari data..."
            className="bg-transparent outline-none w-full text-sm text-slate-700 placeholder:text-slate-400"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded">
            ⌘K
          </kbd>
        </div>

        {/* Notifikasi */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowDropdown(false); }}
            className="relative w-10 h-10 rounded-xl bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition"
          >
            <Bell size={17} className="text-slate-600" />
            {/* Badge notif */}
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <h4 className="font-bold text-sm text-slate-900">Notifikasi</h4>
                <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">
                  Tandai semua dibaca
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { icon: "🔧", title: "Pesanan baru masuk", desc: "Ahmad membuat pesanan Oli Mesin", time: "2 menit lalu", unread: true },
                  { icon: "✅", title: "Transaksi selesai",   desc: "Order #ORD-012 telah diselesaikan", time: "1 jam lalu",   unread: true },
                  { icon: "⚠️", title: "Stok hampir habis",  desc: "Kampas Rem tersisa 3 pcs",         time: "3 jam lalu",   unread: false },
                ].map((n, i) => (
                  <div key={i} className={`flex gap-3 px-5 py-3.5 hover:bg-slate-50 cursor-pointer transition ${n.unread ? "bg-blue-50/40" : ""}`}>
                    <span className="text-xl flex-shrink-0 mt-0.5">{n.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{n.title}</p>
                      <p className="text-xs text-slate-500 truncate">{n.desc}</p>
                      <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                    </div>
                    {n.unread && <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />}
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 text-center border-t border-slate-100">
                <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">
                  Lihat semua notifikasi
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mail */}
        <button className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition">
          <Mail size={17} className="text-slate-600" />
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-slate-200" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowDropdown(!showDropdown); setShowNotif(false); }}
            className="flex items-center gap-3 hover:bg-slate-50 rounded-xl px-3 py-2 transition"
          >
            {/* Avatar inisial */}
            <div className={`w-9 h-9 ${avatarColor} rounded-full flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xs font-bold">{initials}</span>
            </div>

            <div className="text-left hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">{displayName}</p>
              <p className="text-xs text-slate-400 capitalize">{role}</p>
            </div>

            <ChevronDown
              size={15}
              className={`text-slate-400 transition-transform ${showDropdown ? "rotate-180" : ""}`}
            />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
              {/* Info user */}
              <div className="px-4 py-4 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${avatarColor} rounded-full flex items-center justify-center`}>
                    <span className="text-white text-sm font-bold">{initials}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{displayName}</p>
                    <span className="inline-block text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-semibold capitalize mt-0.5">
                      {role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Menu */}
              <div className="py-1.5">
                <button
                  onClick={() => { setShowDropdown(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition"
                >
                  <Settings size={16} className="text-slate-400" />
                  Pengaturan Akun
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition"
                >
                  <LogOut size={16} />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Overlay tutup dropdown saat klik luar */}
      {(showDropdown || showNotif) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowDropdown(false); setShowNotif(false); }}
        />
      )}
    </header>
  );
}
