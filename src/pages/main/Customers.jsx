import { useEffect, useRef, useState } from "react";
import {
  MoreHorizontal,
  Filter,
  FileDown,
  UserCircle,
  Trash2,
  X,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import SearchFilter from "../../components/SearchFilter";
import SelectDropdown from "../../components/SelectDropdown";
import IconButton from "../../components/IconButton";

export default function Customers() {
  const searchInputRef = useRef(null);

  const [customers,       setCustomers]       = useState([]);
  const [searchKeyword,   setSearchKeyword]   = useState("");
  const [tierFilter,      setTierFilter]      = useState("Semua Pelanggan");
  const [loading,         setLoading]         = useState(true);

  // Modal edit
  const [editTarget, setEditTarget] = useState(null); // profil yang sedang diedit
  const [editName,   setEditName]   = useState("");
  const [saving,     setSaving]     = useState(false);

  const tierOptions = ["Semua Pelanggan", "Bronze", "Silver", "Gold", "Platinum"];

  async function fetchCustomers() {
    setLoading(true);

    let query = supabase
      .from("profiles")
      .select("id, full_name, role, tier, points, created_at")
      .eq("role", "member")
      .order("created_at", { ascending: false });

    // Filter tier
    if (tierFilter !== "Semua Pelanggan") {
      query = query.eq("tier", tierFilter);
    }

    // Filter pencarian nama
    if (searchKeyword.trim()) {
      query = query.ilike("full_name", `%${searchKeyword}%`);
    }

    const { data, error } = await query.limit(50);
    if (!error && data) setCustomers(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchCustomers();
    searchInputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchKeyword, tierFilter]);

  // Hapus member
  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus pelanggan ini?")) return;
    await supabase.from("profiles").delete().eq("id", id);
    fetchCustomers();
  }

  // Buka modal edit
  function openEdit(customer) {
    setEditTarget(customer);
    setEditName(customer.full_name || "");
  }

  // Simpan edit nama
  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editName.trim()) return;
    setSaving(true);
    await supabase
      .from("profiles")
      .update({ full_name: editName.trim() })
      .eq("id", editTarget.id);
    setSaving(false);
    setEditTarget(null);
    fetchCustomers();
  }

  const tierBadgeColor = (tier) => {
    const colors = {
      Bronze:   "bg-orange-100 text-orange-700",
      Silver:   "bg-gray-100 text-gray-700",
      Gold:     "bg-yellow-100 text-yellow-700",
      Platinum: "bg-blue-100 text-blue-700",
    };
    return colors[tier] || "bg-lime-100 text-lime-700";
  };

  return (
    <div className="space-y-6">
      {/* PANEL KONTROL ATAS */}
      <div className="flex items-center justify-between">
        <SelectDropdown
          options={tierOptions}
          value={tierFilter}
          onChange={(e) => setTierFilter(e.target.value)}
        />
        <IconButton variant="white">
          <FileDown size={16} /> Export
        </IconButton>
      </div>

      {/* BOX DATA */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between mb-5">
          <SearchFilter
            ref={searchInputRef}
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
              <th>Nama Pelanggan</th>
              <th>Tier</th>
              <th>Poin</th>
              <th>Bergabung</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-10 text-gray-400">
                  Memuat data...
                </td>
              </tr>
            ) : customers.length > 0 ? (
              customers.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-lime-50/40 transition"
                >
                  <td className="py-5"><input type="checkbox" /></td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                        <UserCircle size={24} className="text-lime-600" />
                      </div>
                      <span className="font-semibold text-gray-800">
                        {item.full_name || "—"}
                      </span>
                    </div>
                  </td>

                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tierBadgeColor(item.tier)}`}>
                      {item.tier}
                    </span>
                  </td>

                  <td className="font-medium text-gray-700">{item.points} poin</td>

                  <td className="text-gray-500">
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </td>

                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEdit(item)}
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
                <td colSpan="6" className="text-center py-8 text-gray-400">
                  Data customer tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
          <p>Show result: {customers.length}</p>
        </div>
      </div>

      {/* MODAL EDIT NAMA */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Edit Pelanggan</h3>
              <button onClick={() => setEditTarget(null)}>
                <X size={20} className="text-gray-400 hover:text-gray-700" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
                  placeholder="Nama lengkap"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
