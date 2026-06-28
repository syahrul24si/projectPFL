import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Filter, UserCircle, Plus, Trash2, X, Wrench, Users } from "lucide-react";

import { supabase }        from "../../lib/supabase";
import DashboardCard       from "../../components/DashboardCard";
import SearchFilter        from "../../components/SearchFilter";
import MechanicStatusBadge from "../../components/MechanicStatusBadge";
import IconButton          from "../../components/IconButton";

const SPECIALISTS = ["Mesin", "Kelistrikan", "Body Repair", "General Service", "AC & Pendingin", "Transmisi"];
const STATUS_LIST = ["Aktif", "Cuti", "Nonaktif"];
const emptyForm   = { name: "", phone: "", specialist: SPECIALISTS[0], experience: "", status: "Aktif" };

// Warna avatar per huruf awal nama
const AVATAR_COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-emerald-500",
  "bg-amber-500", "bg-rose-500",  "bg-cyan-500",
];
function avatarColor(name) {
  return AVATAR_COLORS[(name?.charCodeAt(0) || 0) % AVATAR_COLORS.length];
}
function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

export default function Mechanics() {
  const [mechanics,     setMechanics]     = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter,  setStatusFilter]  = useState("Semua");

  // Modal
  const [showModal,  setShowModal]  = useState(false);
  const [editTarget, setEditTarget] = useState(null); // null = tambah baru
  const [form,       setForm]       = useState(emptyForm);
  const [saving,     setSaving]     = useState(false);
  const [formError,  setFormError]  = useState("");

  async function fetchMechanics() {
    setLoading(true);
    let query = supabase.from("mechanics").select("*").order("created_at", { ascending: false });

    if (statusFilter !== "Semua") query = query.eq("status", statusFilter);
    if (searchKeyword.trim())     query = query.ilike("name", `%${searchKeyword}%`);

    const { data, error } = await query;
    if (!error && data) setMechanics(data);
    setLoading(false);
  }

  useEffect(() => { fetchMechanics(); }, [searchKeyword, statusFilter]); // eslint-disable-line

  function openAdd() {
    setEditTarget(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  }

  function openEdit(item) {
    setEditTarget(item);
    setForm({ name: item.name, phone: item.phone || "", specialist: item.specialist, experience: item.experience || "", status: item.status });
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

    if (!form.name.trim()) { setFormError("Nama wajib diisi"); return; }
    if (!form.specialist)  { setFormError("Spesialis wajib dipilih"); return; }

    const payload = {
      name:       form.name.trim(),
      phone:      form.phone.trim(),
      specialist: form.specialist,
      experience: form.experience.trim(),
      status:     form.status,
    };

    setSaving(true);
    const { error } = editTarget
      ? await supabase.from("mechanics").update(payload).eq("id", editTarget.id)
      : await supabase.from("mechanics").insert([payload]);

    if (error) { setFormError("Gagal menyimpan: " + error.message); setSaving(false); return; }

    setSaving(false);
    closeModal();
    fetchMechanics();
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus mekanik ini?")) return;
    await supabase.from("mechanics").delete().eq("id", id);
    fetchMechanics();
  }

  // Hitung ringkasan status
  const totalAktif   = mechanics.filter((m) => m.status === "Aktif").length;
  const totalCuti    = mechanics.filter((m) => m.status === "Cuti").length;
  const totalNonaktif = mechanics.filter((m) => m.status === "Nonaktif").length;

  return (
    <div className="space-y-6">

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: "Total Mekanik", value: mechanics.length, icon: Users,  color: "bg-blue-100 text-blue-600",    border: "border-blue-100" },
          { label: "Aktif Bertugas", value: totalAktif,       icon: Wrench, color: "bg-green-100 text-green-600",  border: "border-green-100" },
          { label: "Sedang Cuti",    value: totalCuti + totalNonaktif, icon: UserCircle, color: "bg-amber-100 text-amber-600", border: "border-amber-100" },
        ].map(({ label, value, icon: Icon, color, border }) => (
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

      {/* ── TOOLBAR ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {["Semua", "Aktif", "Cuti", "Nonaktif"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                statusFilter === s
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2.5 text-sm font-semibold transition shadow-sm shadow-blue-200"
        >
          <Plus size={16} /> Tambah Mekanik
        </button>
      </div>

      {/* ── TABEL ── */}
      <DashboardCard className="p-0 overflow-hidden">
        {/* Search & filter */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <SearchFilter
            placeholder="Cari nama mekanik atau spesialis..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <IconButton variant="gray" className="ml-4">
            <Filter size={15} /> Filter
          </IconButton>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 bg-slate-50/60">
              <th className="py-3.5 pl-6 w-10"><input type="checkbox" /></th>
              <th className="py-3.5 font-semibold">ID</th>
              <th className="py-3.5 font-semibold">Mekanik</th>
              <th className="py-3.5 font-semibold">Spesialis</th>
              <th className="py-3.5 font-semibold">Pengalaman</th>
              <th className="py-3.5 font-semibold">Telepon</th>
              <th className="py-3.5 font-semibold">Status</th>
              <th className="py-3.5 pr-6 text-right font-semibold">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center py-16 text-slate-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Memuat data mekanik...</span>
                  </div>
                </td>
              </tr>
            ) : mechanics.length > 0 ? (
              mechanics.map((item, index) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition group">
                  <td className="py-4 pl-6"><input type="checkbox" /></td>

                  <td className="font-mono text-xs font-semibold text-slate-400">
                    MK-{String(index + 1).padStart(3, "0")}
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      {/* Avatar inisial berwarna */}
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${avatarColor(item.name)}`}>
                        <span className="text-white text-xs font-bold">{getInitials(item.name)}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-400">{item.phone || "—"}</p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">
                      {item.specialist}
                    </span>
                  </td>

                  <td className="text-slate-600">{item.experience || "—"}</td>

                  <td className="text-slate-500 text-xs">{item.phone || "—"}</td>

                  <td><MechanicStatusBadge status={item.status} /></td>

                  <td className="pr-6 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                      <Link
                        to={`/mechanics/${item.id}`}
                        className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                      >
                        Detail
                      </Link>
                      <button
                        onClick={() => openEdit(item)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-16">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <Users size={36} className="text-slate-300" />
                    <p className="text-sm font-medium">Belum ada data mekanik</p>
                    <button onClick={openAdd} className="text-sm text-blue-600 font-semibold hover:underline">
                      + Tambah mekanik pertama
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Footer tabel */}
        {mechanics.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/40">
            <p className="text-sm text-slate-400">
              Menampilkan <span className="font-semibold text-slate-600">{mechanics.length}</span> mekanik
            </p>
          </div>
        )}
      </DashboardCard>

      {/* ── MODAL TAMBAH / EDIT ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">

            {/* Header modal */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {editTarget ? "Edit Mekanik" : "Tambah Mekanik"}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {editTarget ? "Perbarui data mekanik" : "Isi data mekanik baru"}
                </p>
              </div>
              <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition">
                <X size={18} className="text-slate-400" />
              </button>
            </div>

            {/* Body modal */}
            <div className="px-6 py-5">
              {formError && (
                <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nama */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                    Nama Lengkap <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="cth. Budi Santoso"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                  />
                </div>

                {/* Telepon */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="cth. 0812-3456-7890"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                  />
                </div>

                {/* Spesialis & Pengalaman */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Spesialis <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={form.specialist}
                      onChange={(e) => setForm({ ...form, specialist: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                    >
                      {SPECIALISTS.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Pengalaman
                    </label>
                    <input
                      type="text"
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      placeholder="cth. 3 Tahun"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <div className="flex gap-2">
                    {STATUS_LIST.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, status: s })}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition ${
                          form.status === s
                            ? s === "Aktif"
                              ? "bg-green-600 text-white border-green-600"
                              : s === "Cuti"
                              ? "bg-amber-500 text-white border-amber-500"
                              : "bg-red-500 text-white border-red-500"
                            : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60 mt-2"
                >
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </span>
                  ) : editTarget ? "Simpan Perubahan" : "Tambah Mekanik"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
