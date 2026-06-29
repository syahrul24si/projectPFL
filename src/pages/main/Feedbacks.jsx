import { useEffect, useState } from "react";
import { Star, MessageSquare, Trash2, Eye, EyeOff, Filter } from "lucide-react";

import { supabase }  from "../../lib/supabase";
import SearchFilter  from "../../components/SearchFilter";
import IconButton    from "../../components/IconButton";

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

function StarDisplay({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={13}
          className={i <= rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
      ))}
    </div>
  );
}

export default function Feedbacks() {
  const [feedbacks,     setFeedbacks]     = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [ratingFilter,  setRatingFilter]  = useState("Semua");
  const [loading,       setLoading]       = useState(true);
  const [total,         setTotal]         = useState(0);

  async function fetchFeedbacks() {
    setLoading(true);
    let query = supabase
      .from("feedbacks")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    if (ratingFilter !== "Semua") query = query.eq("rating", Number(ratingFilter));
    if (searchKeyword.trim())     query = query.ilike("customer_name", `%${searchKeyword}%`);

    const { data, error, count } = await query.limit(30);
    if (!error && data) { setFeedbacks(data); setTotal(count || 0); }
    setLoading(false);
  }

  useEffect(() => { fetchFeedbacks(); }, [searchKeyword, ratingFilter]); // eslint-disable-line

  async function handleTogglePublish(id, current) {
    await supabase.from("feedbacks").update({ is_published: !current }).eq("id", id);
    fetchFeedbacks();
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus feedback ini?")) return;
    await supabase.from("feedbacks").delete().eq("id", id);
    fetchFeedbacks();
  }

  const avgRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : 0;
  const totalPublished = feedbacks.filter((f) => f.is_published).length;

  return (
    <div className="space-y-6">

      {/* STAT CARDS */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: "Total Feedback",  value: total,          color: "bg-blue-100 text-blue-600",   border: "border-blue-100",   icon: MessageSquare },
          { label: "Rating Rata-rata", value: `${avgRating}★`, color: "bg-yellow-100 text-yellow-600", border: "border-yellow-100", icon: Star },
          { label: "Dipublikasikan",  value: totalPublished, color: "bg-green-100 text-green-600", border: "border-green-100",  icon: Eye },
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

      {/* FILTER RATING */}
      <div className="flex items-center gap-2 flex-wrap">
        {["Semua", "5", "4", "3", "2", "1"].map((r) => (
          <button key={r} onClick={() => setRatingFilter(r)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition ${
              ratingFilter === r
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50"
            }`}
          >
            {r !== "Semua" && <Star size={13} className="fill-current" />}
            {r === "Semua" ? "Semua Rating" : `${r} Bintang`}
          </button>
        ))}
      </div>

      {/* TABEL */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <SearchFilter
            placeholder="Cari nama pelanggan..."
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
              <th className="py-3.5 pl-6 font-semibold">Pelanggan</th>
              <th className="py-3.5 font-semibold">Layanan</th>
              <th className="py-3.5 font-semibold">Rating</th>
              <th className="py-3.5 font-semibold">Pesan</th>
              <th className="py-3.5 font-semibold">Tanggal</th>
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
                    <span className="text-sm">Memuat data feedback...</span>
                  </div>
                </td>
              </tr>
            ) : feedbacks.length > 0 ? feedbacks.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition group">
                <td className="py-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${avatarColor(item.customer_name)} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-black">{getInitials(item.customer_name)}</span>
                    </div>
                    <span className="font-semibold text-slate-800">{item.customer_name}</span>
                  </div>
                </td>
                <td>
                  {item.service_name ? (
                    <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">
                      {item.service_name}
                    </span>
                  ) : (
                    <span className="text-slate-400 text-xs">—</span>
                  )}
                </td>
                <td><StarDisplay rating={item.rating} /></td>
                <td className="max-w-xs">
                  <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">{item.message}</p>
                </td>
                <td className="text-slate-500 text-xs">
                  {new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    item.is_published ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${item.is_published ? "bg-green-500" : "bg-slate-400"}`} />
                    {item.is_published ? "Publik" : "Tersembunyi"}
                  </span>
                </td>
                <td className="pr-6 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() => handleTogglePublish(item.id, item.is_published)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                        item.is_published
                          ? "text-slate-600 bg-slate-100 hover:bg-slate-200"
                          : "text-green-600 bg-green-50 hover:bg-green-100"
                      }`}
                      title={item.is_published ? "Sembunyikan" : "Publikasikan"}
                    >
                      {item.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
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
            )) : (
              <tr>
                <td colSpan="7" className="text-center py-16">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <MessageSquare size={36} className="text-slate-300" />
                    <p className="text-sm font-medium">Belum ada feedback</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {feedbacks.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/40">
            <p className="text-sm text-slate-400">
              Menampilkan <span className="font-semibold text-slate-600">{feedbacks.length}</span> dari{" "}
              <span className="font-semibold text-slate-600">{total}</span> feedback
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
