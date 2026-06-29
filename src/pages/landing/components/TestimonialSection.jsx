import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name:    "Budi Santoso",
    role:    "Pelanggan Setia",
    city:    "Pekanbaru",
    avatar:  "BS",
    color:   "bg-blue-500",
    rating:  5,
    service: "Ganti Oli",
    text:    "Sudah 3 tahun langganan di BengkelKu. Mekaniknya jujur dan tidak pernah menambah-nambahi biaya. Pelayanannya cepat dan hasilnya selalu memuaskan.",
  },
  {
    name:    "Rina Maharani",
    role:    "Member Gold",
    city:    "Pekanbaru",
    avatar:  "RM",
    color:   "bg-violet-500",
    rating:  5,
    service: "Tune Up",
    text:    "Tune up mobilku di BengkelKu hasilnya luar biasa. Tarikan jadi ringan dan mesin lebih halus. Ditambah diskon 15% karena udah tier Gold, makin hemat!",
  },
  {
    name:    "Ahmad Fauzi",
    role:    "Pelanggan",
    city:    "Tampan, Pekanbaru",
    avatar:  "AF",
    color:   "bg-emerald-500",
    rating:  5,
    service: "Servis Mesin",
    text:    "Waktu mesin mobilku bunyi aneh, langsung bawa ke BengkelKu. Dalam 2 jam sudah beres. Penjelasan mekaniknya detail banget sampai aku paham masalahnya.",
  },
  {
    name:    "Dewi Kurnia",
    role:    "Member Silver",
    city:    "Marpoyan, Pekanbaru",
    avatar:  "DK",
    color:   "bg-amber-500",
    rating:  5,
    service: "Servis Rem",
    text:    "Rem mobil saya sudah terasa blong dan berbunyi. Langsung ditangani dengan cepat. Harganya juga sesuai estimasi awal, tidak ada biaya tambahan.",
  },
  {
    name:    "Rizky Hamdani",
    role:    "Pelanggan",
    city:    "Sukajadi, Pekanbaru",
    avatar:  "RH",
    color:   "bg-rose-500",
    rating:  5,
    service: "Spooring",
    text:    "Setir mobil sudah berat dan tidak stabil di jalan. Setelah spooring di BengkelKu, langsung terasa nyaman. Proses cepat, hasil bagus, harga wajar.",
  },
  {
    name:    "Siti Aisyah",
    role:    "Member Bronze",
    city:    "Sail, Pekanbaru",
    avatar:  "SA",
    color:   "bg-cyan-500",
    rating:  5,
    service: "Ganti Aki",
    text:    "Aki motor saya tekor, langsung dibawa ke BengkelKu. Prosesnya cepat hanya 20 menit, aki baru bergaransi, dan harganya tidak kemahalan. Recommended!",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={13} className={i <= count ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
      ))}
    </div>
  );
}

export default function TestimonialSection() {
  return (
    <section id="testimonial" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Kata Pelanggan Kami
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Cerita Nyata dari<br />
            <span className="text-blue-600">Pelanggan BengkelKu</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Kepuasan pelanggan adalah kebanggaan kami. Berikut pengalaman nyata
            mereka setelah servis kendaraan di BengkelKu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <Quote size={16} className="text-blue-400" />
              </div>

              <StarRating count={t.rating} />

              <p className="text-slate-600 text-sm leading-relaxed mt-3 mb-4 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {t.service && (
                <span className="inline-flex self-start text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full mb-4">
                  {t.service}
                </span>
              )}

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-black">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role} · {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Proof bar */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { value: "2.400+", label: "Pelanggan Puas" },
              { value: "4.9/5",  label: "Rating Google" },
              { value: "98%",    label: "Rekomendasikan ke Teman" },
              { value: "10+",    label: "Tahun Melayani" },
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
