import { useState } from "react";
import { Wrench, Settings, Zap, Circle, Battery, Disc, Clock, CheckCircle, ArrowLeft, Car } from "lucide-react";

import { useAuth }   from "../../context/AuthContext";
import { supabase }  from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

const TIER_DISCOUNT = { Bronze: 5, Silver: 10, Gold: 15, Platinum: 20 };

function calcFinalPrice(price, tier) {
  const discountPct = TIER_DISCOUNT[tier] || 0;
  return { discountPct, finalPrice: price - (price * discountPct) / 100 };
}

// Data layanan (sama dengan landing page)
const services = [
  {
    icon:     Zap,
    color:    "bg-amber-100 text-amber-600",
    name:     "Ganti Oli",
    category: "Perawatan Rutin",
    desc:     "Penggantian oli mesin dengan pelumas berkualitas tinggi. Menjaga performa mesin tetap optimal dan umur panjang.",
    price:    85000,
    priceLabel: "Rp 85.000",
    duration: "30 menit",
    points:   ["Oli mesin berkualitas tinggi", "Termasuk filter oli", "Mekanik berpengalaman", "Garansi pengerjaan"],
  },
  {
    icon:     Settings,
    color:    "bg-blue-100 text-blue-600",
    name:     "Servis Mesin",
    category: "Servis Besar",
    desc:     "Pengecekan dan perbaikan menyeluruh pada komponen mesin. Cocok untuk kendaraan yang sudah lama tidak diservis.",
    price:    350000,
    priceLabel: "Rp 350.000",
    duration: "2–3 jam",
    points:   ["Diagnosa mesin lengkap", "Penggantian komponen rusak", "Penyetelan ulang mesin", "Uji coba pasca servis"],
  },
  {
    icon:     Wrench,
    color:    "bg-emerald-100 text-emerald-600",
    name:     "Tune Up",
    category: "Perawatan Rutin",
    desc:     "Perawatan menyeluruh meliputi busi, filter udara, karburator, dan penyetelan mesin agar performa kembali prima.",
    price:    175000,
    priceLabel: "Rp 175.000",
    duration: "1–2 jam",
    points:   ["Penggantian busi & filter", "Servis karburator", "Penyetelan mesin", "Cek sistem pengapian"],
  },
  {
    icon:     Circle,
    color:    "bg-violet-100 text-violet-600",
    name:     "Spooring",
    category: "Ban & Roda",
    desc:     "Penyetelan sudut roda agar kendaraan berjalan lurus dan stabil. Mencegah ban cepat aus dan meningkatkan keselamatan.",
    price:    120000,
    priceLabel: "Rp 120.000",
    duration: "45 menit",
    points:   ["Penyetelan sudut camber & caster", "Pengecekan kondisi ban", "Uji keseimbangan roda", "Rekomendasi rotasi ban"],
  },
  {
    icon:     Battery,
    color:    "bg-rose-100 text-rose-600",
    name:     "Ganti Aki",
    category: "Kelistrikan",
    desc:     "Penggantian baterai kendaraan dengan aki berkualitas bergaransi resmi. Proses cepat dan sistem kelistrikan terjamin.",
    price:    450000,
    priceLabel: "Rp 450.000",
    duration: "20 menit",
    points:   ["Aki bergaransi resmi", "Cek sistem kelistrikan", "Pemasangan profesional", "Garansi 12 bulan"],
  },
  {
    icon:     Disc,
    color:    "bg-cyan-100 text-cyan-600",
    name:     "Servis Rem",
    category: "Keselamatan",
    desc:     "Pengecekan dan penggantian kampas rem, minyak rem, serta penyetelan sistem pengereman untuk keselamatan berkendara.",
    price:    150000,
    priceLabel: "Rp 150.000",
    duration: "1 jam",
    points:   ["Penggantian kampas rem", "Cek minyak rem", "Penyetelan sistem rem", "Uji keamanan pengereman"],
  },
];

export default function MemberServices() {
  const { profile } = useAuth();

  const [selected,   setSelected]   = useState(null); // service yang dipilih
  const [plate,      setPlate]      = useState("");
  const [notes,      setNotes]      = useState("");
  const [loading,    setLoading]    = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg,   setErrorMsg]   = useState("");

  if (!profile) return null;

  const tier        = profile.tier || "Bronze";
  const discount    = TIER_DISCOUNT[tier] || 0;

  const { discountPct, finalPrice } = selected
    ? calcFinalPrice(selected.price, tier)
    : { discountPct: 0, finalPrice: 0 };

  const pointsEarned = Math.floor(finalPrice / 10000);

  async function handleBook(e) {
    e.preventDefault();
    setErrorMsg(""); setSuccessMsg("");

    if (!selected)        { setErrorMsg("Pilih layanan terlebih dahulu"); return; }
    if (!plate.trim())    { setErrorMsg("Nomor plat kendaraan wajib diisi"); return; }

    setLoading(true);

    const { error } = await supabase.from("service_orders").insert([{
      member_id:        profile.id,
      customer_name:    profile.full_name || "Member",
      service_name:     selected.name,
      service_price:    selected.price,
      vehicle_plate:    plate.trim().toUpperCase(),
      notes:            notes.trim() || null,
      discount_applied: discountPct,
      final_price:      finalPrice,
      points_earned:    0,
      status:           "pending",
    }]);

    if (error) { setErrorMsg("Gagal membuat pesanan: " + error.message); setLoading(false); return; }

    setSuccessMsg(`Pesanan layanan ${selected.name} berhasil dibuat! Menunggu konfirmasi admin.`);
    setSelected(null);
    setPlate("");
    setNotes("");
    setLoading(false);
  }

  // ── TAMPIL FORM BOOKING jika ada yang dipilih ──
  if (selected) {
    const Icon = selected.icon;
    return (
      <div className="space-y-6 max-w-xl">
        {/* Tombol kembali */}
        <button onClick={() => { setSelected(null); setErrorMsg(""); setSuccessMsg(""); }}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 font-semibold transition">
          <ArrowLeft size={16} /> Kembali ke daftar layanan
        </button>

        {/* Info layanan terpilih */}
        <DashboardCard>
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 ${selected.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
              <Icon size={26} />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900">{selected.name}</h3>
                  <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full mt-1 inline-block">{selected.category}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock size={13} />
                  {selected.duration}
                </div>
              </div>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">{selected.desc}</p>
            </div>
          </div>
        </DashboardCard>

        {/* Form pemesanan */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          {successMsg && (
            <div className="mb-5 bg-green-50 text-green-700 text-sm px-4 py-3 rounded-xl border border-green-100">{successMsg}</div>
          )}
          {errorMsg && (
            <div className="mb-5 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">{errorMsg}</div>
          )}

          <form onSubmit={handleBook} className="space-y-5">
            {/* Nomor plat */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                Nomor Plat Kendaraan <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Car size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                  placeholder="cth. BM 1234 ABC"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm font-semibold uppercase outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                />
              </div>
            </div>

            {/* Catatan tambahan */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                Catatan Tambahan <span className="text-slate-400 font-normal normal-case">(opsional)</span>
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Keluhan atau informasi tambahan tentang kendaraan..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition resize-none"
              />
            </div>

            {/* Ringkasan biaya */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Harga layanan</span>
                <span className="font-semibold text-slate-800">{selected.priceLabel}</span>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Diskon member ({discountPct}% — tier {tier})</span>
                  <span>- Rp {(selected.price - finalPrice).toLocaleString("id-ID")}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-2">
                <span>Total Bayar</span>
                <span>Rp {finalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-blue-600">
                <span>Estimasi Poin</span>
                <span>+{pointsEarned} poin</span>
              </div>
            </div>

            <button type="submit" disabled={loading || !plate.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3.5 text-sm font-bold text-white disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Memproses...</>
              ) : "Pesan Layanan Sekarang"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ── TAMPIL GRID LAYANAN ──
  return (
    <div className="space-y-6">

      {/* Header info */}
      <DashboardCard>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Pesan Layanan Servis</h2>
            <p className="text-sm text-slate-500 mt-1">Pilih layanan yang kamu butuhkan, lalu isi nomor plat kendaraan</p>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl">
            <CheckCircle size={15} className="text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">Diskon {discount}% — Tier {tier}</span>
          </div>
        </div>
      </DashboardCard>

      {/* Alert sukses (setelah kembali dari form) */}
      {successMsg && (
        <div className="bg-green-50 text-green-700 text-sm px-5 py-4 rounded-2xl border border-green-100">
          ✓ {successMsg}
        </div>
      )}

      {/* Grid layanan */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => {
          const Icon = s.icon;
          const { finalPrice: fp, discountPct: dp } = calcFinalPrice(s.price, tier);

          return (
            <div key={s.name}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden flex flex-col">

              {/* Header card */}
              <div className="p-6 pb-4 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                    {s.category}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 mb-1">{s.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>

                <ul className="space-y-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer card */}
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-xs text-slate-400">Harga setelah diskon</p>
                    <p className="font-black text-blue-600 text-xl">Rp {fp.toLocaleString("id-ID")}</p>
                    {dp > 0 && (
                      <p className="text-xs text-slate-400 line-through">{s.priceLabel}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock size={13} />
                    {s.duration}
                  </div>
                </div>

                <button
                  onClick={() => { setSelected(s); setSuccessMsg(""); setErrorMsg(""); }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-2.5 rounded-xl transition"
                >
                  Pesan Sekarang
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
