import { useEffect, useState } from "react";
import {
  MoreHorizontal,
  Filter,
  FileDown,
  ClipboardList,
  X,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import SearchFilter from "../../components/SearchFilter";
import IconButton from "../../components/IconButton";

const STATUS_OPTIONS = ["Semua Transaksi", "pending", "processing", "completed", "cancelled"];

const statusStyle = (status) => {
  const styles = {
    completed:  "bg-lime-100 text-lime-700",
    processing: "bg-yellow-100 text-yellow-700",
    pending:    "bg-blue-100 text-blue-700",
    cancelled:  "bg-red-100 text-red-700",
  };
  return styles[status] || "bg-gray-100 text-gray-700";
};

const statusLabel = {
  pending:    "Menunggu",
  processing: "Diproses",
  completed:  "Selesai",
  cancelled:  "Dibatalkan",
};

export default function Orders() {
  const [orders,        setOrders]        = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter,  setStatusFilter]  = useState("Semua Transaksi");
  const [loading,       setLoading]       = useState(true);
  const [total,         setTotal]         = useState(0);

  // Modal ubah status
  const [editTarget,  setEditTarget]  = useState(null);
  const [newStatus,   setNewStatus]   = useState("");
  const [saving,      setSaving]      = useState(false);

  async function fetchOrders() {
    setLoading(true);

    let query = supabase
      .from("transactions")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(20);

    if (statusFilter !== "Semua Transaksi") {
      query = query.eq("status", statusFilter);
    }
    if (searchKeyword.trim()) {
      query = query.ilike("customer_name", `%${searchKeyword}%`);
    }

    const { data, error, count } = await query;
    if (!error && data) {
      setOrders(data);
      setTotal(count || 0);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, searchKeyword]);

  function openStatusModal(order) {
    setEditTarget(order);
    setNewStatus(order.status);
  }

  async function handleSaveStatus(e) {
    e.preventDefault();
    setSaving(true);

    const { error } = await supabase
      .from("transactions")
      .update({ status: newStatus })
      .eq("id", editTarget.id);

    if (!error) {
      setEditTarget(null);
      fetchOrders();
    }
    setSaving(false);
  }

  return (
    <div className="space-y-6">
      {/* PANEL KONTROL ATAS */}
      <div className="flex items-center justify-between">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s === "Semua Transaksi" ? s : statusLabel[s]}
            </option>
          ))}
        </select>

        <IconButton variant="white">
          <FileDown size={16} /> Export
        </IconButton>
      </div>

      {/* BOX DATA */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between mb-5">
          <SearchFilter
            placeholder="Cari nama pelanggan..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <IconButton variant="gray" className="ml-4">
            <Filter size={16} /> Filters
          </IconButton>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="py-4 w-10"><input type="checkbox" /></th>
              <th>ID Order</th>
              <th>Nama Customer</th>
              <th>Total</th>
              <th>Diskon</th>
              <th>Final</th>
              <th>Poin</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" className="text-center py-10 text-gray-400">
                  Memuat data...
                </td>
              </tr>
            ) : orders.length > 0 ? (
              orders.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-lime-50/40 transition"
                >
                  <td className="py-5"><input type="checkbox" /></td>

                  <td className="font-semibold text-gray-700">
                    ORD-{String(index + 1).padStart(3, "0")}
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                        <ClipboardList size={22} className="text-lime-600" />
                      </div>
                      <span className="font-semibold text-gray-800">
                        {item.customer_name || "—"}
                      </span>
                    </div>
                  </td>

                  <td>Rp {Number(item.total_price).toLocaleString("id-ID")}</td>
                  <td>{Number(item.discount_applied)}%</td>
                  <td className="font-semibold">Rp {Number(item.final_price).toLocaleString("id-ID")}</td>
                  <td>{item.points_earned} poin</td>

                  <td className="text-gray-500">
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </td>

                  <td>
                    <span className={`px-4 py-2 rounded-full text-xs font-semibold ${statusStyle(item.status)}`}>
                      {statusLabel[item.status] || item.status}
                    </span>
                  </td>

                  <td className="text-right">
                    <button
                      onClick={() => openStatusModal(item)}
                      className="p-2 hover:bg-gray-100 rounded-lg inline-flex"
                      title="Ubah Status"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center py-8 text-gray-400">
                  Data transaksi tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
          <p>Show result: {orders.length} dari {total}</p>
        </div>
      </div>

      {/* MODAL UBAH STATUS */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Ubah Status Transaksi</h3>
              <button onClick={() => setEditTarget(null)}>
                <X size={20} className="text-gray-400 hover:text-gray-700" />
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              Pelanggan: <span className="font-semibold text-gray-800">{editTarget.customer_name}</span>
            </p>

            <form onSubmit={handleSaveStatus} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
                >
                  <option value="pending">Menunggu</option>
                  <option value="processing">Diproses</option>
                  <option value="completed">Selesai</option>
                  <option value="cancelled">Dibatalkan</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan Status"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
