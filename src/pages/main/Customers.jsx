import { useEffect, useRef, useState } from "react";
import { UserCircle, Trash2, X, Users, Star, Award, Filter } from "lucide-react";

import { supabase }   from "../../lib/supabase";
import SearchFilter   from "../../components/SearchFilter";
import IconButton     from "../../components/IconButton";

const TIER_OPTIONS = ["Semua", "Bronze", "Silver", "Gold", "Platinum"];

const tierBadge = (tier) => ({
  Bronze:   "bg-orange-100 text-orange-700",
  Silver:   "bg-slate-100 text-slate-600",
  Gold:     "bg-yellow-100 text-yellow-700",
  Platinum: "bg-blue-100 text-blue-700",
})[tier] || "bg-slate-100 text-slate-600";

const AVATAR_COLORS = ["bg-blue-500","bg-violet-500","bg-emerald-500","bg-amber-500","bg-rose-500","bg-cyan-500"];
function avatarColor(name) { return AVATAR_COLORS[(name?.charCodeAt(0) || 0) % AVATAR_COLORS.length]; }
function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

export default function Customers() {
  const searchRef = useRef(null);

  const [customers,     setCustomers]     = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [tierFilter,    setTierFilter]    = useState("Semua");
  const [loading,       setLoading]       = useState(true);
  const [editTarget,    setEditTarget]    = useState(null);
  const [editName,      setEditName]      = useState("");
  const [saving,        setSaving]        = useState(false);

  async function fetchCustomers() {
    setLoading(true);
    let query = supabase.from("profiles").select("id, full_name, tier, points, created_at")
      .eq("role", "member").order("created_at", { ascending: false });
    if (tierFilter !== "Semua")   query = query.eq("tier", tierFilter);
    if (searchKeyword.trim())     query = query.ilike("full_name", `%${searchKeyword}%`);
    const { data, error } = await query.limit(50);
    if (!error && data) setCustomers(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchCustomers();
    searchRef.current?.focus();
  }, [searchKeyword, tierFilter]); // eslint-disable-line

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus pelanggan ini?")) return;
    await supabase.from("profiles").delete().eq("id", id);
    fetchCustomers();
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editName.trim()) return;
    setSaving(true);
    await supabase.from("profiles").update({ full_name: editName.trim() }).eq("id", editTarget.id);
    setSaving(false);
    setEditTarget(null);
    fetchCustomers();
  }

  const totalGold     = customers.filter((c) => c.tier === "Gold" || c.tier === "Platinum").length;
  const totalPoints   = customers.reduce((sum, c) => sum + (c.points || 0), 0);

  return (
    <div className="space-y-6">

      {/* STAT CARDS */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: "Total Pelanggan", value: customers.length, color: "bg-blue-100 text-blue-600",   border: "border-blue-100",   icon: Users },
          { label: "Gold & Platinum", value: totalGold,        color: "bg-yellow-100 text-yellow-600", border: "border-yellow-100", icon: Award },
          { label: "Total Poin",      value: totalPoints.toLocaleString("id-ID"), color: "bg-violet-100 text-violet-600", border: "border-violet-100", icon: Star },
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

      {/* TOOLBAR: filter tier */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {TIER_OPTIONS.map((t) => (
            <button key={t} onClick={() => setTierFilter(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                tierFilter === t
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* TABEL */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <SearchFilter
            ref={searchRef}
            placeholder="Cari nama pelanggan..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <IconButton variant="gray" className="ml-4"><Filter size={15} /> Filter</IconButton>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 bg-slate-50/60">
              <th className="py-3.5 pl-6 w-10"><input type="checkbox" /></th>
              <th className="py-3.5 font-semibold">Pelanggan</th>
              <th className="py-3.5 font-semibold">Tier</th>
              <th className="py-3.5 font-semibold">Poin</th>
              <th className="py-3.5 font-semibold">Bergabung</th>
              <th className="py-3.5 pr-6 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-16 text-slate-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Memuat data pelanggan...</span>
                  </div>
                </td>
              </tr>
            ) : customers.length > 0 ? customers.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition group">
                <td className="py-4 pl-6"><input type="checkbox" /></td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${avatarColor(item.full_name)}`}>
                      <span className="text-white text-xs font-bold">{getInitials(item.full_name)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{item.full_name || "—"}</p>
                      <p className="text-xs text-slate-400">Member</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tierBadge(item.tier)}`}>
                    {item.tier}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <Star size={13} className="text-yellow-500" />
                    <span className="font-semibold text-slate-700">{item.points}</span>
                    <span className="text-xs text-slate-400">poin</span>
                  </div>
                </td>
                <td className="text-slate-500 text-xs">
                  {new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td className="pr-6 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => { setEditTarget(item); setEditName(item.full_name || ""); }}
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
                <td colSpan="6" className="text-center py-16">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <UserCircle size={36} className="text-slate-300" />
                    <p className="text-sm font-medium">Belum ada pelanggan terdaftar</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {customers.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/40">
            <p className="text-sm text-slate-400">
              Menampilkan <span className="font-semibold text-slate-600">{customers.length}</span> pelanggan
            </p>
          </div>
        )}
      </div>

      {/* MODAL EDIT */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Edit Pelanggan</h3>
                <p className="text-xs text-slate-400 mt-0.5">Perbarui nama pelanggan</p>
              </div>
              <button onClick={() => setEditTarget(null)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition">
                <X size={18} className="text-slate-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Nama Lengkap</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                </div>
                <button type="submit" disabled={saving}
                  className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60">
                  {saving ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
