import { useEffect, useState } from "react";
import { Star, Send, MessageSquare } from "lucide-react";

import { useAuth }   from "../../context/AuthContext";
import { supabase }  from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

const SERVICE_OPTIONS = [
  "Ganti Oli",
  "Servis Mesin",
  "Tune Up",
  "Spooring",
  "Ganti Aki",
  "Servis Rem",
  "Lainnya",
];

const statusStyle = {
  completed:  "bg-green-100 text-green-700",
  processing: "bg-yellow-100 text-yellow-700",
  pending:    "bg-blue-100 text-blue-700",
  cancelled:  "bg-red-100 text-red-600",
};
const statusLabel = { pending: "Menunggu", processing: "Diproses", completed: "Selesai", cancelled: "Dibatalkan" };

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

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={13}
          className={i <= count ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
      ))}
    </div>
  );
}

export default function MemberFeedback() {
  const { profile } = useAuth();

  // Form state
  const [serviceName, setServiceName] = useState(SERVICE_OPTIONS[0]);
  const [rating,      setRating]      = useState(5);
  const [message,     setMessage]     = useState("");
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting,  setSubmitting]  = useState(false);
  const [successMsg,  setSuccessMsg]  = useState("");
  const [errorMsg,    setErrorMsg]    = useState("");

  // Riwayat feedback saya
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [loading,     setLoading]     = useState(true);

  async function fetchMyFeedbacks() {
    if (!profile) return;
    const { data, error } = await supabase
      .from("feedbacks")
      .select("id, service_name, rating, message, is_published, created_at")
      .eq("member_id", profile.id)
      .order("created_at", { ascending: false });
    if (!error && data) setMyFeedbacks(data);
    setLoading(false);
  }

  useEffect(() => { fetchMyFeedbacks(); }, [profile]); // eslint-disable-line

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!message.trim()) {
      setErrorMsg("Pesan tidak boleh kosong");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("feedbacks").insert([{
      member_id:     profile.id,
      customer_name: profile.full_name || "Member",
      service_name:  serviceName,
      rating,
      message:       message.trim(),
      is_published:  true,
    }]);

    if (error) {
      setErrorMsg("Gagal mengirim feedback: " + error.message);
      setSubmitting(false);
      return;
    }

    setSuccessMsg("Terima kasih! Feedback kamu sudah dikirim.");
    setMessage("");
    setRating(5);
    setServiceName(SERVICE_OPTIONS[0]);
    setSubmitting(false);
    fetchMyFeedbacks();
  }

  if (!profile) return null;

  return (
    <div className="space-y-6 max-w-2xl">

      {/* FORM FEEDBACK */}
      <DashboardCard>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <MessageSquare size={18} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Beri Feedback</h3>
            <p className="text-xs text-slate-400">Bagikan pengalaman servis kamu</p>
          </div>
        </div>

        {successMsg && (
          <div className="mb-5 bg-green-50 text-green-700 text-sm px-4 py-3 rounded-xl border border-green-100">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-5 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pilih layanan */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
              Layanan yang Diservis
            </label>
            <select
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
            >
              {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          {/* Rating bintang */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
              Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i)}
                  onMouseEnter={() => setHoverRating(i)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition"
                >
                  <Star
                    size={32}
                    className={`transition ${
                      i <= (hoverRating || rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-slate-200"
                    }`}
                  />
                </button>
              ))}
              <span className="text-sm text-slate-500 ml-2">
                {["", "Sangat Buruk", "Buruk", "Cukup", "Bagus", "Sangat Bagus"][hoverRating || rating]}
              </span>
            </div>
          </div>

          {/* Pesan */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
              Pesan / Ulasan <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ceritakan pengalaman kamu saat menggunakan layanan BengkelKu..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Mengirim...
              </>
            ) : (
              <>
                <Send size={15} /> Kirim Feedback
              </>
            )}
          </button>
        </form>
      </DashboardCard>

      {/* RIWAYAT FEEDBACK SAYA */}
      <DashboardCard>
        <h3 className="text-lg font-bold text-slate-900 mb-5">Riwayat Feedback Saya</h3>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-7 h-7 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : myFeedbacks.length > 0 ? (
          <div className="space-y-4">
            {myFeedbacks.map((f) => (
              <div key={f.id} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className={`w-10 h-10 ${avatarColor(profile.full_name)} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-black">{getInitials(profile.full_name)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1 gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <StarRating count={f.rating} />
                      {f.service_name && (
                        <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
                          {f.service_name}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        f.is_published ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                      }`}>
                        {f.is_published ? "Publik" : "Tersembunyi"}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(f.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{f.message}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-10 text-slate-400">
            <MessageSquare size={32} className="text-slate-300" />
            <p className="text-sm">Belum ada feedback yang dikirim</p>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
