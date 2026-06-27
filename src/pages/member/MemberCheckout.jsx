import { useEffect, useState } from "react";
import { ShoppingCart, Package } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

// Hitung diskon berdasarkan tier
const TIER_DISCOUNT = { Bronze: 5, Silver: 10, Gold: 15, Platinum: 20 };

function calcFinalPrice(totalPrice, tier) {
  const discountPct = TIER_DISCOUNT[tier] || 0;
  const discountAmt = (totalPrice * discountPct) / 100;
  return { discountPct, finalPrice: totalPrice - discountAmt };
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
      const { data } = await supabase
        .from("spareparts")
        .select("id, name, price, stock")
        .gt("stock", 0)
        .order("name");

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
    setErrorMsg("");
    setSuccessMsg("");

    if (!selectedPart) {
      setErrorMsg("Pilih sparepart terlebih dahulu");
      return;
    }
    if (qty < 1) {
      setErrorMsg("Jumlah minimal 1");
      return;
    }
    if (selectedPartData && qty > selectedPartData.stock) {
      setErrorMsg(`Stok tidak cukup (tersedia: ${selectedPartData.stock})`);
      return;
    }

    setLoading(true);

    // Insert transaksi
    const { error: txError } = await supabase.from("transactions").insert([
      {
        member_id:        profile.id,
        customer_name:    profile.full_name || "Member",
        total_price:      totalPrice,
        discount_applied: discountPct,
        final_price:      finalPrice,
        points_earned:    0,          // trigger akan isi saat status = completed
        status:           "pending",
      },
    ]);

    if (txError) {
      setErrorMsg("Gagal membuat pesanan: " + txError.message);
      setLoading(false);
      return;
    }

    // Kurangi stok sparepart
    await supabase
      .from("spareparts")
      .update({ stock: selectedPartData.stock - qty })
      .eq("id", selectedPart);

    setSuccessMsg("Pesanan berhasil dibuat! Menunggu konfirmasi admin.");
    setSelectedPart("");
    setQty(1);
    setLoading(false);
  }

  return (
    <div className="space-y-6 max-w-xl">
      <DashboardCard>
        <h3 className="text-xl font-bold text-gray-950 mb-1">Buat Pesanan</h3>
        <p className="text-sm text-gray-400">
          Tier kamu: <span className="font-semibold text-lime-600">{profile.tier}</span>
          {" "}— diskon <span className="font-semibold">{discountPct}%</span> otomatis diterapkan
        </p>
      </DashboardCard>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {successMsg && (
          <div className="mb-5 bg-green-50 text-green-600 text-sm px-4 py-3 rounded-lg">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-5 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pilih Sparepart */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pilih Sparepart
            </label>
            {fetchingParts ? (
              <p className="text-sm text-gray-400">Memuat sparepart...</p>
            ) : (
              <select
                value={selectedPart}
                onChange={(e) => setSelectedPart(e.target.value)}
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
              >
                <option value="">-- Pilih sparepart --</option>
                {spareparts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — Rp {Number(s.price).toLocaleString("id-ID")} (stok: {s.stock})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Jumlah */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
            />
          </div>

          {/* Ringkasan harga */}
          {selectedPartData && (
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">Rp {totalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-lime-600">
                <span>Diskon ({discountPct}%)</span>
                <span>- Rp {(totalPrice - finalPrice).toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-950 border-t border-gray-200 pt-2">
                <span>Total Bayar</span>
                <span>Rp {finalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-lime-600">
                <span>Estimasi Poin</span>
                <span>+{pointsEarned} poin</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !selectedPart}
            className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-xl py-3 text-sm font-bold text-black disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Buat Pesanan"}
          </button>
        </form>
      </div>
    </div>
  );
}
