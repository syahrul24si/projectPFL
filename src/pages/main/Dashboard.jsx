import { useEffect, useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  ShieldCheck,
  MoreVertical,
  Calendar,
  Wrench,
} from "lucide-react";

import DashboardCard   from "../../components/DashboardCard";
import StatCard        from "../../components/StatCard";
import StatusBadge     from "../../components/StatusBadge";
import DashboardButton from "../../components/DashboardButton";
import MiniCard        from "../../components/MiniCard";

import { supabase } from "../../lib/supabase";

const statusMap = {
  completed:  "Selesai",
  processing: "Proses",
  pending:    "Menunggu",
  cancelled:  "Batal",
};

export default function Dashboard() {
  const [stats,         setStats]         = useState({ revenue: 0, customers: 0, completed: 0, totalOrders: 0 });
  const [latestOrders,  setLatestOrders]  = useState([]);
  const [loadingStats,  setLoadingStats]  = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      setLoadingStats(true);

      // Ambil semua data paralel
      const [txRes, custRes] = await Promise.all([
        supabase.from("transactions").select("id, customer_name, final_price, status, created_at"),
        supabase.from("profiles").select("id, status").eq("role", "member"),
      ]);

      const transactions = txRes.data || [];
      const customers    = custRes.data || [];

      const totalRevenue    = transactions.reduce((sum, t) => sum + Number(t.final_price), 0);
      const completedOrders = transactions.filter((t) => t.status === "completed").length;

      setStats({
        revenue:     totalRevenue,
        customers:   customers.length,
        completed:   completedOrders,
        totalOrders: transactions.length,
      });

      // 3 transaksi terbaru
      const latest = transactions
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 3)
        .map((t, i) => ({
          no:     String(i + 1).padStart(2, "0"),
          name:   t.customer_name || "—",
          date:   new Date(t.created_at).toLocaleDateString("id-ID"),
          status: statusMap[t.status] || t.status,
          total:  `Rp ${Number(t.final_price).toLocaleString("id-ID")}`,
        }));

      setLatestOrders(latest);
      setLoadingStats(false);
    }

    loadDashboard();
  }, []);

  const statsCards = [
    {
      title: "Pendapatan CRM",
      value: `Rp ${stats.revenue.toLocaleString("id-ID")}`,
      desc:  `${stats.totalOrders} total transaksi`,
      icon:  DollarSign,
    },
    {
      title: "Total Customer",
      value: stats.customers,
      desc:  "Pelanggan terdaftar",
      icon:  ShoppingCart,
    },
    {
      title: "Service Selesai",
      value: stats.completed,
      desc:  "Data service pelanggan",
      icon:  ShieldCheck,
    },
  ];

  return (
    <div className="space-y-6">
      {/* SECTION 1: STATS ROW */}
      <div className="grid grid-cols-3 gap-6">
        {statsCards.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* SECTION 2: CHARTS ROW */}
      <div className="grid grid-cols-3 gap-6">
        <DashboardCard className="col-span-2">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-950">Tren Transaksi Pelanggan</h3>
              <div className="flex items-center gap-3 mt-2">
                <h2 className="text-3xl font-bold">
                  Rp {stats.revenue.toLocaleString("id-ID")}
                </h2>
                <span className="bg-lime-500 text-white text-xs px-3 py-1 rounded-full">
                  ↗ CRM Analitis
                </span>
              </div>
            </div>
            <DashboardButton variant="outline" className="flex items-center gap-2">
              7 Hari Terakhir <Calendar size={16} />
            </DashboardButton>
          </div>

          <div className="h-64 flex items-end gap-5 border-b border-gray-100 pb-4">
            {[40, 58, 45, 60, 52, 35, 42].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full h-52 flex items-end justify-center">
                  <div
                    className="w-10 rounded-t-xl bg-lime-300"
                    style={{ height: `${height}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-3">{18 + index} Mei</p>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex justify-between mb-8">
            <h3 className="text-xl font-bold">Laporan CRM</h3>
            <DashboardButton variant="outlineSmall">Bulan Ini</DashboardButton>
          </div>

          <div className="w-48 h-48 mx-auto rounded-full border-[28px] border-lime-400 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center">
              <Wrench className="text-lime-600" size={34} />
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8 text-sm text-gray-500">
            <span>● Member</span>
            <span>● Service</span>
            <span>● Promo</span>
          </div>

          <DashboardButton variant="solid" className="mt-8">
            Lihat Laporan Lengkap
          </DashboardButton>
        </DashboardCard>
      </div>

      {/* SECTION 3: TABLES & SUMMARY ROW */}
      <div className="grid grid-cols-3 gap-6">
        <DashboardCard className="col-span-2">
          <div className="flex justify-between mb-6">
            <h3 className="text-xl font-bold">Order Terbaru</h3>
            <MoreVertical className="text-gray-400" />
          </div>

          {loadingStats ? (
            <p className="text-sm text-gray-400">Memuat data...</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-4">No</th>
                  <th>Pelanggan</th>
                  <th>Tanggal Order</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {latestOrders.map((order) => (
                  <tr key={order.no} className="border-b last:border-none">
                    <td className="py-5 text-gray-500">{order.no}</td>
                    <td className="font-bold">{order.name}</td>
                    <td className="font-semibold">{order.date}</td>
                    <td><StatusBadge status={order.status} /></td>
                    <td className="font-bold">{order.total}</td>
                  </tr>
                ))}
                {latestOrders.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-gray-400">
                      Belum ada transaksi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </DashboardCard>

        <DashboardCard>
          <div className="flex justify-between mb-8">
            <h3 className="text-xl font-bold">Ringkasan CRM</h3>
            <DashboardButton variant="outlineSmall">7 Hari</DashboardButton>
          </div>

          <div className="h-56 flex items-end gap-5">
            {[45, 60, 35, 40, 62, 50, 44].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-4 rounded-t-lg bg-lime-400"
                  style={{ height: `${height}%` }}
                ></div>
                <p className="text-xs text-gray-400 mt-3">{18 + index}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <MiniCard label="Total Transaksi" value={stats.totalOrders} />
            <MiniCard label="Pelanggan"       value={stats.customers} />
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
