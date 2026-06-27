import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Award, ClipboardList } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

const TIER_THRESHOLD = { Bronze: 500, Silver: 1500, Gold: 3000, Platinum: Infinity };
const TIER_COLORS = {
  Bronze:   "bg-orange-100 text-orange-700 border-orange-200",
  Silver:   "bg-gray-100 text-gray-700 border-gray-200",
  Gold:     "bg-yellow-100 text-yellow-700 border-yellow-200",
  Platinum: "bg-blue-100 text-blue-700 border-blue-200",
};
const TIER_DISCOUNT = { Bronze: 5, Silver: 10, Gold: 15, Platinum: 20 };

export default function MemberDashboard() {
  const { profile } = useAuth();
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    if (!profile) return;

    async function fetchRecent() {
      const { data } = await supabase
        .from("transactions")
        .select("id, final_price, status, created_at, points_earned")
        .eq("member_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(3);

      setRecentOrders(data || []);
      setLoading(false);
    }

    fetchRecent();
  }, [profile]);

  if (!profile) return null;

  const { tier, points, full_name } = profile;
  const discount  = TIER_DISCOUNT[tier] || 0;
  const threshold = TIER_THRESHOLD[tier];
  const nextTier  = { Bronze: "Silver", Silver: "Gold", Gold: "Platinum" }[tier];
  const progress  = nextTier
    ? Math.min((points / threshold) * 100, 100)
    : 100;

  const statusLabel = { pending: "Menunggu", processing: "Diproses", completed: "Selesai", cancelled: "Dibatalkan" };
  const statusStyle = {
    completed:  "bg-lime-100 text-lime-700",
    processing: "bg-yellow-100 text-yellow-700",
    pending:    "bg-blue-100 text-blue-700",
    cancelled:  "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6">
      {/* HEADER SAMBUTAN */}
      <DashboardCard>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-950">
              Halo, {full_name || "Member"} 👋
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Selamat datang di area member BengkelKu
            </p>
          </div>
          <span className={`px-5 py-2 rounded-full text-sm font-bold border ${TIER_COLORS[tier]}`}>
            {tier} Member
          </span>
        </div>
      </DashboardCard>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-6">
        {/* Poin */}
        <DashboardCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center">
              <Star className="text-lime-600" size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Poin Saya</h3>
          </div>
          <h2 className="text-3xl font-bold text-gray-950">{points}</h2>
          <p className="text-sm text-gray-500 mt-2">poin terkumpul</p>
        </DashboardCard>

        {/* Tier & diskon */}
        <DashboardCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center">
              <Award className="text-lime-600" size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Tier Saya</h3>
          </div>
          <h2 className="text-3xl font-bold text-gray-950">{tier}</h2>
          <p className="text-sm text-gray-500 mt-2">Diskon {discount}% setiap transaksi</p>
        </DashboardCard>

        {/* Shortcut buat pesanan */}
        <DashboardCard className="flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center">
              <ShoppingCart className="text-lime-600" size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Pesanan</h3>
          </div>
          <Link
            to="/member/checkout"
            className="mt-auto w-full bg-lime-300 hover:bg-lime-400 transition rounded-xl py-3 text-sm font-bold text-center text-black block"
          >
            Buat Pesanan Baru
          </Link>
        </DashboardCard>
      </div>

      {/* PROGRESS TIER */}
      {nextTier && (
        <DashboardCard>
          <div className="flex justify-between mb-3">
            <p className="text-sm font-semibold text-gray-700">
              Progres menuju tier <span className="text-lime-600">{nextTier}</span>
            </p>
            <p className="text-sm text-gray-400">
              {points} / {threshold} poin
            </p>
          </div>
          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-lime-400 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </DashboardCard>
      )}

      {/* TRANSAKSI TERBARU */}
      <DashboardCard>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Transaksi Terbaru</h3>
          <Link to="/member/orders" className="text-sm text-lime-600 font-semibold">
            Lihat Semua →
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400">Memuat data...</p>
        ) : recentOrders.length > 0 ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-400 border-b border-gray-100">
                <th className="py-3">Tanggal</th>
                <th>Total</th>
                <th>Poin</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((t) => (
                <tr key={t.id} className="border-b border-gray-100 last:border-none">
                  <td className="py-4 text-gray-500">
                    {new Date(t.created_at).toLocaleDateString("id-ID")}
                  </td>
                  <td className="font-semibold">
                    Rp {Number(t.final_price).toLocaleString("id-ID")}
                  </td>
                  <td>{t.points_earned} poin</td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[t.status]}`}>
                      {statusLabel[t.status] || t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm text-gray-400 py-4">Belum ada transaksi</p>
        )}
      </DashboardCard>
    </div>
  );
}
