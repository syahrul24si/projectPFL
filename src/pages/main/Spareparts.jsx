import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MoreHorizontal,
  Filter,
  FileDown,
  Package,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import SearchFilter from "../../components/SearchFilter";
import IconButton from "../../components/IconButton";

// Form kosong untuk tambah/edit
const emptyForm = { name: "", stock: "", price: "" };

export default function Spareparts() {
  const [spareparts,    setSpareparts]    = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading,       setLoading]       = useState(true);

  // Modal state
  const [showModal,  setShowModal]  = useState(false);
  const [editTarget, setEditTarget] = useState(null); // null = tambah baru
  const [form,       setForm]       = useState(emptyForm);
  const [saving,     setSaving]     = useState(false);
  const [formError,  setFormError]  = useState("");

  async function fetchSpareparts() {
    setLoading(true);
    let query = supabase
      .from("spareparts")
      .select("*")
      .order("created_at", { ascending: false });

    if (searchKeyword.trim()) {
      query = query.ilike("name", `%${searchKeyword}%`);
    }

    const { data, error } = await query;
    if (!error && data) setSpareparts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchSpareparts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchKeyword]);

  function openAddModal() {
    setEditTarget(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  }

  function openEditModal(item) {
    setEditTarget(item);
    setForm({ name: item.name, stock: String(item.stock), price: String(item.price) });
    setFormError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditTarget(null);
    setForm(emptyForm);
    setFormError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!form.name.trim() || form.stock === "" || form.price === "") {
      setFormError("Semua field wajib diisi");
      return;
    }

    const payload = {
      name:  form.name.trim(),
      stock: parseInt(form.stock, 10),
      price: parseFloat(form.price),
    };

    setSaving(true);

    if (editTarget) {
      // UPDATE
      const { error } = await supabase
        .from("spareparts")
        .update(payload)
        .eq("id", editTarget.id);

      if (error) { setFormError("Gagal menyimpan: " + error.message); setSaving(false); return; }
    } else {
      // INSERT
      const { error } = await supabase.from("spareparts").insert([payload]);
      if (error) { setFormError("Gagal menyimpan: " + error.message); setSaving(false); return; }
    }

    setSaving(false);
    closeModal();
    fetchSpareparts();
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus sparepart ini?")) return;
    await supabase.from("spareparts").delete().eq("id", id);
    fetchSpareparts();
  }

  const statusLabel = (stock) => (stock > 20 ? "Ready" : stock > 0 ? "Low Stock" : "Habis");
  const statusStyle = (stock) =>
    stock > 20
      ? "bg-lime-100 text-lime-700"
      : stock > 0
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <div className="space-y-6">
      {/* PANEL KONTROL ATAS */}
      <div className="flex items-center justify-between">
        <select className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600">
          <option>Semua Sparepart</option>
        </select>

        <div className="flex gap-3">
          <IconButton variant="white">
            <FileDown size={16} /> Export
          </IconButton>
          <IconButton variant="white" onClick={openAddModal}>
            <Plus size={16} /> Tambah Sparepart
          </IconButton>
        </div>
      </div>

      {/* BOX DATA */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between mb-5">
          <SearchFilter
            placeholder="Cari nama sparepart..."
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
              <th>ID Sparepart</th>
              <th>Nama Sparepart</th>
              <th>Stok</th>
              <th>Harga</th>
              <th>Status</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center py-10 text-gray-400">
                  Memuat data...
                </td>
              </tr>
            ) : spareparts.length > 0 ? (
              spareparts.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-lime-50/40 transition"
                >
                  <td className="py-5"><input type="checkbox" /></td>

                  <td className="font-semibold text-gray-700">
                    SP-{String(index + 1).padStart(3, "0")}
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                        <Package size={22} className="text-lime-600" />
                      </div>
                      <span className="font-semibold text-gray-800">{item.name}</span>
                    </div>
                  </td>

                  <td>{item.stock} pcs</td>

                  <td>Rp {Number(item.price).toLocaleString("id-ID")}</td>

                  <td>
                    <span className={`px-4 py-2 rounded-full text-xs font-semibold ${statusStyle(item.stock)}`}>
                      {statusLabel(item.stock)}
                    </span>
                  </td>

                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-2 hover:bg-gray-100 rounded-lg inline-flex"
                        title="Edit"
                      >
                        <MoreHorizontal size={20} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 hover:bg-red-50 rounded-lg inline-flex text-red-400"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-400">
                  Data sparepart tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
          <p>Show result: {spareparts.length}</p>
        </div>
      </div>

      {/* MODAL TAMBAH / EDIT */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                {editTarget ? "Edit Sparepart" : "Tambah Sparepart"}
              </h3>
              <button onClick={closeModal}>
                <X size={20} className="text-gray-400 hover:text-gray-700" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Nama Sparepart</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
                  placeholder="cth. Oli Mesin"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Stok (pcs)</label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
                  placeholder="cth. 50"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
                  placeholder="cth. 85000"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : editTarget ? "Simpan Perubahan" : "Tambah Sparepart"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
