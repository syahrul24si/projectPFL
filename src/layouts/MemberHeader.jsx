import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogOut, Settings, Star, Award } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

const AVATAR_COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-emerald-500",
  "bg-amber-500", "bg-rose-500",  "bg-cyan-500",
];
function avatarColor(name) {
  return AVATAR_COLORS[(name?.charCodeAt(0) || 0) % AVATAR_COLORS.length];
}

const TIER_STYLE = {
  Bronze:   { badge: "bg-orange-100 text-orange-700 border-orange-200", bar: "bg-orange-400" },
  Silver:   { badge: "bg-slate-100 text-slate-600 border-slate-300",    bar: "bg-slate-400" },
  Gold:     { badge: "bg-yellow-100 text-yellow-700 border-yellow-200", bar: "bg-yellow-400" },
  Platinum: { badge: "bg-blue-100 text-blue-700 border-blue-200",       bar: "bg-blue-500" },
};
const TIER_THRESHOLD = { Bronze: 500, Silver: 1500, Gold: 3000 };
const TIER_NEXT      = { Bronze: "Silver", Silver: "Gold", Gold: "Platinum" };

export default function MemberHeader() {
  const { profile }  = useAuth();
  const navigate     = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotif,    setShowNotif]    = useState(false);

  const name      = profile?.full_name || "Member";
  const tier      = profile?.tier      || "Bronze";
  const points    = profile?.points    || 0;
  const initials  = getInitials(name);
  const color     = avatarColor(name);
  const tierStyle = TIER_STYLE[tier] || TIER_STYLE.Bronze;

  // Progress ke tier berikutnya
  const nextTier   = TIER_NEXT[tier];
  const threshold  = TIER_THRESHOLD[tier];
  const progress   = nextTier ? Math.min((points / threshold) * 100, 100) : 100;

  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-30 ml-64 bg-white border-b border-slate-200 px-8 h-[72px] flex items-center justify-between shadow-sm">

      {/* ── KIRI: Sapaan ── */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            {getGreeting()}, <span className="text-blue-600">{name}</span> 👋
          </h2>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">{today}</p>
      </div>

      {/* ── KANAN ── */}
      <div className="flex items-center gap-3">

        {/* Tier + Poin chip */}
        <div className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border ${tierStyle.badge} text-xs font-semibold`}>
          <Award size={14} />
          {tier}
          <span className="w-px h-3 bg-current opacity-30" />
          <Star size={13} />
          {points.toLocaleString("id-ID")} poin
        </div>

        {/* Notifikasi */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowDropdown(false); }}
            className="relative w-10 h-10 rounded-xl bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition"
          >
            <Bell size={17} className="text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {showNotif && (
            <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <h4 className="font-bold text-sm text-slate-900">Notifikasi</h4>
                <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">
                  Tandai dibaca
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { icon: "🎉", title: "Selamat datang!", desc: "Akun member kamu sudah aktif", time: "Baru saja", unread: true },
                  { icon: "⭐", title: "Poin bertambah", desc: "Kamu mendapat poin dari transaksi terakhir", time: "1 jam lalu", unread: false },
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
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-slate-200" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowDropdown(!showDropdown); setShowNotif(false); }}
            className="flex items-center gap-3 hover:bg-slate-50 rounded-xl px-3 py-2 transition"
          >
            <div className={`w-9 h-9 ${color} rounded-full flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xs font-bold">{initials}</span>
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">{name}</p>
              <p className="text-xs text-slate-400">Member</p>
            </div>
            <ChevronDown
              size={15}
              className={`text-slate-400 transition-transform ${showDropdown ? "rotate-180" : ""}`}
            />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">

              {/* Info user + tier */}
              <div className="px-4 py-4 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center`}>
                    <span className="text-white text-sm font-bold">{initials}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{name}</p>
                    <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-semibold border mt-0.5 ${tierStyle.badge}`}>
                      {tier} Member
                    </span>
                  </div>
                </div>

                {/* Poin & progress */}
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Star size={12} className="text-yellow-500" />
                      <span className="font-semibold text-slate-700">{points.toLocaleString("id-ID")} poin</span>
                    </div>
                    {nextTier && (
                      <span className="text-xs text-slate-400">
                        → {nextTier}
                      </span>
                    )}
                  </div>
                  {nextTier && (
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${tierStyle.bar} rounded-full transition-all`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                  {!nextTier && (
                    <p className="text-xs text-blue-600 font-semibold text-center">🏆 Tier Tertinggi!</p>
                  )}
                </div>
              </div>

              {/* Menu */}
              <div className="py-1.5">
                <button
                  onClick={() => setShowDropdown(false)}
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

      {/* Overlay tutup dropdown */}
      {(showDropdown || showNotif) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowDropdown(false); setShowNotif(false); }}
        />
      )}
    </header>
  );
}
