import { useEffect, useState } from "react";
import { ClipboardList, X, TrendingUp, CheckCircle, Clock, XCircle } from "lucide-react";

import { supabase }  from "../../lib/supabase";
import SearchFilter  from "../../components/SearchFilter";
import IconButton    from "../../components/IconButton";

const STATUS_TABS = ["Semua", "pending", "processing", "completed", "cancelled"];

const statusLabel = { pending: "Menunggu", processing: "Diproses", completed: "Selesai", cancelled: "Dibatalkan" };
const statusStyle = {
  completed:  "bg-green-100 text-green-700",
  processing: "bg-yellow-100 text-yellow-700",
  pending:    "bg-blue-100 text-blue-700",
  cancelled:  "bg-red-100 text-red-600",
};
const statusDot = {
  completed:  "bg-green-500",
  processing: "bg-yellow-500",
  pending:    "bg-blue-500",
  cancelled:  "bg-red-500",
};

export default function Orders() {
  const [orders,        setOrders]        = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter,  setStatusFilter]  = useState("Semua");
  const [loading,       setLoading]       = useState(true);
  const [total,         setTotal]         = useState(0);
  const [editTarget,    setEditTarget]    = useState(null);
  const [newStatus,     setNewStatus]     = useState("");
  const [saving,        setSaving]        = useState(false);

  async function fetchOrders() {
    setLoading(true);
    let query = supabase.from("transactions").select("*", { count: "exact" })
      .order("created_at", { ascending: false }).limit(30);
    if (statusFilter !== "Semua")  query = query.eq("status", statusFilter);
    if (searchKeyword.trim())      query = query.ilike("customer_name", `%${searchKeyword}%`);
    const { data, error, count } = await query;
    if (!error && data) { setOrders(data); setTotal(count || 0); }
    setLoading(false);
  }

  useEffect(() => { fetchOrders(); }, [statusFilter, searchKeyword]); // eslint-disable-line

  async function handleSaveStatus(e) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("transactions").update({ status: newStatus }).eq("id", editTarget.id);
    if (!error) { setEditTarget(null); fetchOrders(); }
    setSaving(false);
  }

  // Stats dari data yang dimuat
  const totalRevenue   = orders.filter((o) => o.status === "completed").reduce((sum, o) => sum + Number(o.final_price), 0);
  const totalSelesai   = orders.filter((o) => o.status === "completed").length;
  const totalMenunggu  = orders.filter((o) => o.status === "pending").length;

  return (
    <div className="space-y-6">

      {/* STAT CARDS */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: "Total Transaksi",  value: total, color: "bg-blue-100 text-blue-600",   border: "border-blue-100",   icon: TrendingUp },
          { label: "Sudah Selesai",    value: totalSelesai,  color: "bg-green-100 text-green-600", border: "border-green-100", icon: CheckCircle },
          { label: "Menunggu Proses",  value: totalMenunggu, color: "bg-amber-100 text-amber-600", border: "border-amber-100", icon: Clock },
        ].map(({ label, value, color, border, icon: Icon }) => (
          <div key={label} className={`bg-white rounded-2xl p-5 shadow-sm border ${border} flex items-center gap-4`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* REVENUE BANNER */}
      {totalRevenue > 0 && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-sm">Total Pendapatan (transaksi selesai)</p>
            <p className="text-white text-2xl font-black mt-1">
              Rp {totalRevenue.toLocaleString("id-ID")}
            </p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} className="text-white" />
          </div>
        </div>
      )}

      {/* TOOLBAR: filter status */}
      <div className="flex items-center gap-2 flex-wrap">
        {STATUS_TABS.map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
              statusFilter === s
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50"
            }`}
          >
            {s !== "Semua" && (
              <span className={`w-2 h-2 rounded-full ${statusDot[s]}`} />
            )}
            {s === "Semua" ? "Semua" : statusLabel[s]}
          </button>
        ))}
      </div>

      {/* TABEL */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <SearchFilter placeholder="Cari nama pelanggan..." value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} />
          <IconButton variant="gray" className="ml-4">Filter</IconButton>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 bg-slate-50/60">
              <th className="py-3.5 pl-6 font-semibold w-10"><input type="checkbox" /></th>
              <th className="py-3.5 font-semibold">ID Order</th>
              <th className="py-3.5 font-semibold">Pelanggan</th>
              <th className="py-3.5 font-semibold">Total</th>
              <th className="py-3.5 font-semibold">Diskon</th>
              <th className="py-3.5 font-semibold">Final</th>
              <th className="py-3.5 font-semibold">Poin</th>
              <th className="py-3.5 font-semibold">Tanggal</th>
              <th className="py-3.5 font-semibold">Status</th>
              <th className="py-3.5 pr-6 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" className="text-center py-16 text-slate-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Memuat data transaksi...</span>
                  </div>
                </td>
              </tr>
            ) : orders.length > 0 ? orders.map((item, index) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition group">
                <td className="py-4 pl-6"><input type="checkbox" /></td>
                <td className="font-mono text-xs font-semibold text-slate-400">
                  ORD-{String(index + 1).padStart(3, "0")}
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <ClipboardList size={16} className="text-blue-600" />
                    </div>
                    <span className="font-semibold text-slate-800">{item.customer_name || "—"}</span>
                  </div>
                </td>
                <td className="text-slate-600">Rp {Number(item.total_price).toLocaleString("id-ID")}</td>
                <td>
                  {Number(item.discount_applied) > 0 ? (
                    <span className="text-green-600 font-semibold">{Number(item.discount_applied)}%</span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="font-bold text-slate-900">Rp {Number(item.final_price).toLocaleString("id-ID")}</td>
                <td>
                  {item.points_earned > 0 ? (
                    <span className="text-yellow-600 font-semibold">+{item.points_earned}</span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="text-slate-500 text-xs">
                  {new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[item.status] || "bg-slate-100 text-slate-600"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDot[item.status] || "bg-slate-400"}`} />
                    {statusLabel[item.status] || item.status}
                  </span>
                </td>
                <td className="pr-6 text-right">
                  <button
                    onClick={() => { setEditTarget(item); setNewStatus(item.status); }}
                    className="opacity-0 group-hover:opacity-100 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                  >
                    Ubah Status
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="10" className="text-center py-16">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <ClipboardList size={36} className="text-slate-300" />
                    <p className="text-sm font-medium">Belum ada transaksi</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {orders.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/40">
            <p className="text-sm text-slate-400">
              Menampilkan <span className="font-semibold text-slate-600">{orders.length}</span> dari{" "}
              <span className="font-semibold text-slate-600">{total}</span> transaksi
            </p>
          </div>
        )}
      </div>

      {/* MODAL UBAH STATUS */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Ubah Status Transaksi</h3>
                <p className="text-xs text-slate-400 mt-0.5">{editTarget.customer_name}</p>
              </div>
              <button onClick={() => setEditTarget(null)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition">
                <X size={18} className="text-slate-400" />
              </button>
            </div>

            <div className="px-6 py-5">
              <form onSubmit={handleSaveStatus} className="space-y-4">
                {/* Pilih status pakai tombol visual */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: "pending",    label: "Menunggu",  style: "border-blue-300 bg-blue-50 text-blue-700",   active: "bg-blue-500 text-white border-blue-500" },
                      { value: "processing", label: "Diproses",  style: "border-yellow-300 bg-yellow-50 text-yellow-700", active: "bg-yellow-500 text-white border-yellow-500" },
                      { value: "completed",  label: "Selesai",   style: "border-green-300 bg-green-50 text-green-700",  active: "bg-green-500 text-white border-green-500" },
                      { value: "cancelled",  label: "Dibatalkan", style: "border-red-300 bg-red-50 text-red-600",     active: "bg-red-500 text-white border-red-500" },
                    ].map((s) => (
                      <button key={s.value} type="button" onClick={() => setNewStatus(s.value)}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition ${newStatus === s.value ? s.active : s.style}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" disabled={saving}
                  className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60">
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </span>
                  ) : "Simpan Status"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
