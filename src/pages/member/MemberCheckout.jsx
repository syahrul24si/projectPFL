import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";

import { useAuth }   from "../../context/AuthContext";
import { supabase }  from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

const TIER_DISCOUNT = { Bronze: 5, Silver: 10, Gold: 15, Platinum: 20 };

function calcFinalPrice(totalPrice, tier) {
  const discountPct = TIER_DISCOUNT[tier] || 0;
  return { discountPct, finalPrice: totalPrice - (totalPrice * discountPct) / 100 };
}

export default function MemberCheckout() {
  const { profile } = useAuth();

  const [spareparts,    setSpareparts]    = useState([]);
  const [selectedPart,  setSelectedPart]  = useState("");
  const [qty,           setQty]           = useState(1);
  const [loading,       setLoading]       = useState(false);
  const [fetchingParts, setFetchingParts] = useState(true);
  const [successMsg,    setSuccessMsg]    = useState("");
  const [errorMsg,      setErrorMsg]      = useState("");

  useEffect(() => {
    async function fetchParts() {
      const { data } = await supabase.from("spareparts").select("id, name, price, stock").gt("stock", 0).order("name");
      setSpareparts(data || []);
      setFetchingParts(false);
    }
    fetchParts();
  }, []);

  if (!profile) return null;

  const selectedPartData = spareparts.find((s) => s.id === selectedPart);
  const totalPrice = selectedPartData ? Number(selectedPartData.price) * qty : 0;
  const { discountPct, finalPrice } = calcFinalPrice(totalPrice, profile.tier);
  const pointsEarned = Math.floor(finalPrice / 10000);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg(""); setSuccessMsg("");

    if (!selectedPart)                              { setErrorMsg("Pilih sparepart terlebih dahulu"); return; }
    if (qty < 1)                                    { setErrorMsg("Jumlah minimal 1"); return; }
    if (selectedPartData && qty > selectedPartData.stock) { setErrorMsg(`Stok tidak cukup (tersedia: ${selectedPartData.stock})`); return; }

    setLoading(true);

    const { error: txError } = await supabase.from("transactions").insert([{
      member_id: profile.id, customer_name: profile.full_name || "Member",
      total_price: totalPrice, discount_applied: discountPct,
      final_price: finalPrice, points_earned: 0, status: "pending",
    }]);

    if (txError) { setErrorMsg("Gagal membuat pesanan: " + txError.message); setLoading(false); return; }

    await supabase.from("spareparts").update({ stock: selectedPartData.stock - qty }).eq("id", selectedPart);

    setSuccessMsg("Pesanan berhasil dibuat! Menunggu konfirmasi admin.");
    setSelectedPart(""); setQty(1); setLoading(false);
  }

  return (
    <div className="space-y-6 max-w-xl">
      <DashboardCard>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <ShoppingCart className="text-blue-600" size={20} />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Buat Pesanan</h3>
        </div>
        <p className="text-sm text-slate-500 mt-2">
          Tier kamu: <span className="font-semibold text-blue-600">{profile.tier}</span>
          {" "}— diskon <span className="font-semibold text-blue-600">{TIER_DISCOUNT[profile.tier]}%</span> otomatis diterapkan
        </p>
      </DashboardCard>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {successMsg && (
          <div className="mb-5 bg-green-50 text-green-700 text-sm px-4 py-3 rounded-xl border border-green-100">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-5 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Pilih Sparepart</label>
            {fetchingParts ? (
              <p className="text-sm text-slate-400">Memuat sparepart...</p>
            ) : (
              <select value={selectedPart} onChange={(e) => setSelectedPart(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400">
                <option value="">-- Pilih sparepart --</option>
                {spareparts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — Rp {Number(s.price).toLocaleString("id-ID")} (stok: {s.stock})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Jumlah</label>
            <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {selectedPartData && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold text-slate-800">Rp {totalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Diskon ({discountPct}%)</span>
                <span>- Rp {(totalPrice - finalPrice).toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-2">
                <span>Total Bayar</span>
                <span>Rp {finalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-blue-600">
                <span>Estimasi Poin</span>
                <span>+{pointsEarned} poin</span>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading || !selectedPart}
            className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60">
            {loading ? "Memproses..." : "Buat Pesanan"}
          </button>
        </form>
      </div>
    </div>
  );
}
