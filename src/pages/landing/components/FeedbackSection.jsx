import { useEffect, useState } from "react";
import { Star, Quote, MessageSquare } from "lucide-react";
import { supabase } from "../../../lib/supabase";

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
        <Star key={i} size={13} className={i <= count ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
      ))}
    </div>
  );
}

export default function FeedbackSection() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    async function fetchFeedbacks() {
      const { data, error } = await supabase
        .from("feedbacks")
        .select("id, customer_name, service_name, rating, message, created_at")
        .eq("is_published", true)
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error && data) setFeedbacks(data);
      setLoading(false);
    }
    fetchFeedbacks();
  }, []);

  // Hitung rata-rata rating
  const avgRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : "—";

  return (
    <section id="feedback" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <MessageSquare size={13} />
            Ulasan Pelanggan
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Apa Kata Pelanggan<br />
            <span className="text-blue-600">BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Ribuan pelanggan telah mempercayakan kendaraan mereka kepada BengkelKu.
            Berikut pengalaman nyata dari mereka.
          </p>
        </div>

        {/* Konten */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : feedbacks.length === 0 ? (
          // Tampilkan placeholder jika belum ada feedback di DB
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: "Budi Santoso",  service: "Ganti Oli",    rating: 5, message: "Pelayanan cepat dan ramah. Mekaniknya profesional dan harga terjangkau. Pasti balik lagi!" },
              { name: "Sari Lestari",  service: "Tune Up",      rating: 5, message: "Tune up kendaraan saya hasilnya memuaskan. Tarikan jadi lebih enteng dan mesin lebih halus." },
              { name: "Ahmad Fauzi",   service: "Servis Rem",   rating: 5, message: "Rem mobil saya sudah blong, langsung dibawa ke BengkelKu dan selesai dalam 1 jam. Mantap!" },
              { name: "Dewi Rahayu",   service: "Spooring",     rating: 4, message: "Spooring hasilnya bagus, setir tidak berat lagi. Proses pengerjaan cepat dan transparan." },
              { name: "Rizky Hamdani", service: "Servis Mesin", rating: 5, message: "Servis mesin total selesai tepat waktu. Mekaniknya menjelaskan dengan detail apa saja yang diperbaiki." },
              { name: "Indah Permata", service: "Ganti Aki",    rating: 5, message: "Ganti aki cepat, aki bergaransi 1 tahun. Harga sesuai yang ditawarkan, tidak ada biaya tersembunyi." },
            ].map((t) => (
              <div key={t.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <Quote size={16} className="text-blue-400" />
                </div>
                <StarRating count={t.rating} />
                <p className="text-slate-600 text-sm leading-relaxed mt-3 mb-5 flex-1">
                  &ldquo;{t.message}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${avatarColor(t.name)} rounded-full flex items-center justify-center`}>
                      <span className="text-white text-xs font-black">{getInitials(t.name)}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{t.name}</p>
                      <p className="text-xs text-slate-400">Member BengkelKu</p>
                    </div>
                  </div>
                  {t.service && (
                    <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">
                      {t.service}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {feedbacks.map((t) => (
              <div key={t.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <Quote size={16} className="text-blue-400" />
                </div>
                <StarRating count={t.rating} />
                <p className="text-slate-600 text-sm leading-relaxed mt-3 mb-5 flex-1">
                  &ldquo;{t.message}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${avatarColor(t.customer_name)} rounded-full flex items-center justify-center`}>
                      <span className="text-white text-xs font-black">{getInitials(t.customer_name)}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{t.customer_name}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(t.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  {t.service_name && (
                    <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">
                      {t.service_name}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rating bar */}
        <div className="mt-12 bg-slate-50 rounded-2xl border border-slate-100 px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { value: avgRating, label: "Rating Rata-rata" },
              { value: `${feedbacks.length || "100+"}`, label: "Total Ulasan" },
              { value: "98%",   label: "Pelanggan Puas" },
              { value: "4",     label: "Jenis Layanan" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black text-blue-600">{value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
