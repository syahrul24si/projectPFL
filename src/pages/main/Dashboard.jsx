import {
  DollarSign,
  ShoppingCart,
  ShieldCheck,
  MoreVertical,
  Calendar,
  Wrench,
} from "lucide-react";

import DashboardCard from "../../components/DashboardCard";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import DashboardButton from "../../components/DashboardButton";
import MiniCard from "../../components/MiniCard";

import customers from "../../data/customers";
import orders from "../../data/orders";

const totalRevenue = orders.reduce((sum, item) => sum + item.totalPrice, 0);
const completedOrders = orders.filter((item) => item.status === "Selesai").length;
const activeCustomers = customers.filter((item) => item.status === "Aktif").length;

const stats = [
  {
    title: "Pendapatan CRM",
    value: `Rp ${totalRevenue.toLocaleString("id-ID")}`,
    desc: "Berdasarkan 800 transaksi",
    icon: DollarSign,
  },
  {
    title: "Total Customer",
    value: customers.length,
    desc: `${activeCustomers} pelanggan aktif`,
    icon: ShoppingCart,
  },
  {
    title: "Service Selesai",
    value: completedOrders,
    desc: "Data service pelanggan",
    icon: ShieldCheck,
  },
];

const latestOrders = orders.slice(0, 3).map((item, index) => ({
  no: String(index + 1).padStart(2, "0"),
  name: item.customerName,
  code: `#${item.orderId}`,
  date: item.date,
  time: index === 0 ? "09:20" : index === 1 ? "08:45" : "08:10",
  status:
    item.status === "Diproses"
      ? "Proses"
      : item.status === "Menunggu"
      ? "Menunggu"
      : item.status === "Selesai"
      ? "Selesai"
      : "Batal",
  total: `Rp ${item.totalPrice.toLocaleString("id-ID")}`,
  mechanic:
    index === 0
      ? "Andi Pratama"
      : index === 1
      ? "Deni Saputra"
      : "Rizky Maulana",
}));

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* SECTION 1: STATS ROW */}
      <div className="grid grid-cols-3 gap-6">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* SECTION 2: CHARTS ROW */}
      <div className="grid grid-cols-3 gap-6">
        <DashboardCard className="col-span-2">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-950">
                Tren Transaksi Pelanggan
              </h3>

              <div className="flex items-center gap-3 mt-2">
                <h2 className="text-3xl font-bold">
                  Rp {totalRevenue.toLocaleString("id-ID")}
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

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-4">No</th>
                <th>Pelanggan</th>
                <th>Tanggal Order</th>
                <th>Status</th>
                <th>Total</th>
                <th>Mekanik</th>
              </tr>
            </thead>

            <tbody>
              {latestOrders.map((order) => (
                <tr key={order.no} className="border-b last:border-none">
                  <td className="py-5 text-gray-500">{order.no}</td>

                  <td>
                    <p className="font-bold">{order.name}</p>
                    <p className="text-xs text-gray-400">{order.code}</p>
                  </td>

                  <td>
                    <p className="font-semibold">{order.date}</p>
                    <p className="text-xs text-gray-400">{order.time}</p>
                  </td>

                  <td>
                    <StatusBadge status={order.status} />
                  </td>

                  <td className="font-bold">{order.total}</td>
                  <td>{order.mechanic}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <MiniCard label="Total Transaksi" value={orders.length} />
            <MiniCard label="Pelanggan Aktif" value={activeCustomers} />
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}