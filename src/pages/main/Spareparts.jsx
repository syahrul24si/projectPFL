import { useEffect, useState } from "react";
import { Package, Plus, Trash2, X, Filter, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

import { supabase }  from "../../lib/supabase";
import SearchFilter  from "../../components/SearchFilter";
import IconButton    from "../../components/IconButton";

const emptyForm = { name: "", stock: "", price: "" };

const statusLabel = (s) => s > 20 ? "Ready" : s > 0 ? "Low Stock" : "Habis";
const statusStyle = (s) =>
  s > 20 ? "bg-green-100 text-green-700" :
  s > 0  ? "bg-yellow-100 text-yellow-700" :
           "bg-red-100 text-red-600";
const statusIcon = (s) =>
  s > 20 ? <CheckCircle size={13} /> :
  s > 0  ? <AlertTriangle size={13} /> :
           <XCircle size={13} />;

export default function Spareparts() {
  const [spareparts,    setSpareparts]    = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [stockFilter,   setStockFilter]   = useState("Semua");
  const [loading,       setLoading]       = useState(true);
  const [showModal,     setShowModal]     = useState(false);
  const [editTarget,    setEditTarget]    = useState(null);
  const [form,          setForm]          = useState(emptyForm);
  const [saving,        setSaving]        = useState(false);
  const [formError,     setFormError]     = useState("");

  async function fetchSpareparts() {
    setLoading(true);
    let query = supabase.from("spareparts").select("*").order("created_at", { ascending: false });
    if (searchKeyword.trim()) query = query.ilike("name", `%${searchKeyword}%`);
    if (stockFilter === "Ready")     query = query.gt("stock", 20);
    if (stockFilter === "Low Stock") query = query.gt("stock", 0).lte("stock", 20);
    if (stockFilter === "Habis")     query = query.eq("stock", 0);
    const { data, error } = await query;
    if (!error && data) setSpareparts(data);
    setLoading(false);
  }

  useEffect(() => { fetchSpareparts(); }, [searchKeyword, stockFilter]); // eslint-disable-line

  function openAdd()       { setEditTarget(null); setForm(emptyForm); setFormError(""); setShowModal(true); }
  function openEdit(item)  { setEditTarget(item); setForm({ name: item.name, stock: String(item.stock), price: String(item.price) }); setFormError(""); setShowModal(true); }
  function closeModal()    { setShowModal(false); setEditTarget(null); setForm(emptyForm); setFormError(""); }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    if (!form.name.trim() || form.stock === "" || form.price === "") {
      setFormError("Semua field wajib diisi");
      return;
    }
    const payload = { name: form.name.trim(), stock: parseInt(form.stock, 10), price: parseFloat(form.price) };
    setSaving(true);
    const { error } = editTarget
      ? await supabase.from("spareparts").update(payload).eq("id", editTarget.id)
      : await supabase.from("spareparts").insert([payload]);
    if (error) { setFormError("Gagal menyimpan: " + error.message); setSaving(false); return; }
    setSaving(false); closeModal(); fetchSpareparts();
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus sparepart ini?")) return;
    await supabase.from("spareparts").delete().eq("id", id);
    fetchSpareparts();
  }

  const totalReady    = spareparts.filter((s) => s.stock > 20).length;
  const totalLowStock = spareparts.filter((s) => s.stock > 0 && s.stock <= 20).length;
  const totalHabis    = spareparts.filter((s) => s.stock === 0).length;

  return (
    <div className="space-y-6">

      {/* STAT CARDS */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: "Total Sparepart", value: spareparts.length,  color: "bg-blue-100 text-blue-600",   border: "border-blue-100",   icon: Package },
          { label: "Stok Aman",       value: totalReady,          color: "bg-green-100 text-green-600", border: "border-green-100",  icon: CheckCircle },
          { label: "Perlu Restok",    value: totalLowStock + totalHabis, color: "bg-amber-100 text-amber-600", border: "border-amber-100", icon: AlertTriangle },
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

      {/* TOOLBAR */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {["Semua", "Ready", "Low Stock", "Habis"].map((s) => (
            <button key={s} onClick={() => setStockFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                stockFilter === s
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2.5 text-sm font-semibold transition shadow-sm shadow-blue-200">
          <Plus size={16} /> Tambah Sparepart
        </button>
      </div>

      {/* TABEL */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <SearchFilter placeholder="Cari nama sparepart..." value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} />
          <IconButton variant="gray" className="ml-4"><Filter size={15} /> Filter</IconButton>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 bg-slate-50/60">
              <th className="py-3.5 pl-6 font-semibold w-10"><input type="checkbox" /></th>
              <th className="py-3.5 font-semibold">ID</th>
              <th className="py-3.5 font-semibold">Nama Sparepart</th>
              <th className="py-3.5 font-semibold">Stok</th>
              <th className="py-3.5 font-semibold">Harga Satuan</th>
              <th className="py-3.5 font-semibold">Status</th>
              <th className="py-3.5 pr-6 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center py-16 text-slate-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Memuat data sparepart...</span>
                  </div>
                </td>
              </tr>
            ) : spareparts.length > 0 ? spareparts.map((item, index) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition group">
                <td className="py-4 pl-6"><input type="checkbox" /></td>
                <td className="font-mono text-xs font-semibold text-slate-400">
                  SP-{String(index + 1).padStart(3, "0")}
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Package size={18} className="text-blue-600" />
                    </div>
                    <span className="font-semibold text-slate-800">{item.name}</span>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${item.stock === 0 ? "text-red-500" : item.stock <= 20 ? "text-amber-600" : "text-slate-800"}`}>
                      {item.stock}
                    </span>
                    <span className="text-xs text-slate-400">pcs</span>
                  </div>
                </td>
                <td className="font-semibold text-slate-800">
                  Rp {Number(item.price).toLocaleString("id-ID")}
                </td>
                <td>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(item.stock)}`}>
                    {statusIcon(item.stock)} {statusLabel(item.stock)}
                  </span>
                </td>
                <td className="pr-6 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => openEdit(item)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(item.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="text-center py-16">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <Package size={36} className="text-slate-300" />
                    <p className="text-sm font-medium">Belum ada data sparepart</p>
                    <button onClick={openAdd} className="text-sm text-blue-600 font-semibold hover:underline">
                      + Tambah sparepart pertama
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {spareparts.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/40">
            <p className="text-sm text-slate-400">
              Menampilkan <span className="font-semibold text-slate-600">{spareparts.length}</span> sparepart
            </p>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{editTarget ? "Edit Sparepart" : "Tambah Sparepart"}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{editTarget ? "Perbarui data sparepart" : "Isi data sparepart baru"}</p>
              </div>
              <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition">
                <X size={18} className="text-slate-400" />
              </button>
            </div>

            <div className="px-6 py-5">
              {formError && (
                <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">{formError}</div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                    Nama Sparepart <span className="text-red-400">*</span>
                  </label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="cth. Oli Mesin Shell" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Stok (pcs) <span className="text-red-400">*</span>
                    </label>
                    <input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      placeholder="cth. 50"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Harga (Rp) <span className="text-red-400">*</span>
                    </label>
                    <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="cth. 85000"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                  </div>
                </div>

                <button type="submit" disabled={saving}
                  className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60 mt-2">
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </span>
                  ) : editTarget ? "Simpan Perubahan" : "Tambah Sparepart"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
