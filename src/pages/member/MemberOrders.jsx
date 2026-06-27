import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

const statusLabel = {
  pending:    "Menunggu",
  processing: "Diproses",
  completed:  "Selesai",
  cancelled:  "Dibatalkan",
};

const statusStyle = {
  completed:  "bg-lime-100 text-lime-700",
  processing: "bg-yellow-100 text-yellow-700",
  pending:    "bg-blue-100 text-blue-700",
  cancelled:  "bg-red-100 text-red-700",
};

export default function MemberOrders() {
  const { profile } = useAuth();

  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [total,   setTotal]   = useState(0);

  useEffect(() => {
    if (!profile) return;

    async function fetchOrders() {
      setLoading(true);
      const { data, error, count } = await supabase
        .from("transactions")
        .select("*", { count: "exact" })
        .eq("member_id", profile.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setOrders(data);
        setTotal(count || 0);
      }
      setLoading(false);
    }

    fetchOrders();
  }, [profile]);

  return (
    <div className="space-y-6">
      <DashboardCard>
        <h3 className="text-xl font-bold text-gray-950 mb-1">Riwayat Pesanan</h3>
        <p className="text-sm text-gray-400">Total {total} transaksi</p>
      </DashboardCard>

      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="py-4">No</th>
              <th>Nama Customer</th>
              <th>Total Harga</th>
              <th>Diskon</th>
              <th>Final</th>
              <th>Poin</th>
              <th>Tanggal</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center py-10 text-gray-400">
                  Memuat data...
                </td>
              </tr>
            ) : orders.length > 0 ? (
              orders.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-lime-50/40 transition"
                >
                  <td className="py-5 text-gray-500">
                    {String(index + 1).padStart(2, "0")}
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                        <ClipboardList size={20} className="text-lime-600" />
                      </div>
                      <span className="font-semibold text-gray-800">
                        {item.customer_name || "—"}
                      </span>
                    </div>
                  </td>

                  <td>Rp {Number(item.total_price).toLocaleString("id-ID")}</td>
                  <td>{Number(item.discount_applied)}%</td>
                  <td className="font-semibold">
                    Rp {Number(item.final_price).toLocaleString("id-ID")}
                  </td>
                  <td>{item.points_earned} poin</td>

                  <td className="text-gray-500">
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </td>

                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[item.status]}`}>
                      {statusLabel[item.status] || item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-8 text-gray-400">
                  Belum ada transaksi
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
