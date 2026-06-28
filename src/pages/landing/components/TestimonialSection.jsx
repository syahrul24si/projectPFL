import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name:   "Hendra Wijaya",
    role:   "Pemilik Bengkel Hendra Motor",
    city:   "Pekanbaru, Riau",
    avatar: "HW",
    color:  "bg-blue-500",
    rating: 5,
    text:   "Sejak pakai BengkelKu, pencatatan transaksi jadi jauh lebih rapi. Dulu sering kehilangan data pelanggan karena catatan manual. Sekarang semua tersimpan otomatis dan bisa dicek kapan saja.",
  },
  {
    name:   "Sari Permata",
    role:   "Admin Bengkel Sari Jaya",
    city:   "Dumai, Riau",
    avatar: "SP",
    color:  "bg-violet-500",
    rating: 5,
    text:   "Fitur manajemen sparepart sangat membantu. Kami bisa langsung tahu stok mana yang hampir habis tanpa harus cek fisik satu per satu. Proses kerja jadi lebih cepat dan efisien.",
  },
  {
    name:   "Rizky Akbar",
    role:   "Member BengkelKu",
    city:   "Pekanbaru, Riau",
    avatar: "RA",
    color:  "bg-emerald-500",
    rating: 5,
    text:   "Sistem poin dan tiernya seru banget! Saya sudah masuk tier Gold dan dapat diskon 15% setiap servis. Jadi lebih semangat untuk servis rutin karena ada reward-nya.",
  },
  {
    name:   "Fajar Nugroho",
    role:   "Mekanik Senior",
    city:   "Bengkalis, Riau",
    avatar: "FN",
    color:  "bg-amber-500",
    rating: 5,
    text:   "Sebagai mekanik, saya sekarang bisa lihat jadwal servis dengan lebih teratur. Data kendaraan pelanggan sudah tersimpan semua, jadi tidak perlu tanya ulang setiap kali servis.",
  },
  {
    name:   "Dewi Lestari",
    role:   "Pemilik Bengkel Dewi Motor",
    city:   "Kampar, Riau",
    avatar: "DL",
    color:  "bg-rose-500",
    rating: 5,
    text:   "Awalnya ragu mau beralih ke sistem digital, tapi setelah coba BengkelKu ternyata mudah sekali digunakan. Dashboard-nya simpel dan semua fitur langsung bisa dipahami tanpa pelatihan khusus.",
  },
  {
    name:   "Andi Pratama",
    role:   "Member Platinum BengkelKu",
    city:   "Pekanbaru, Riau",
    avatar: "AP",
    color:  "bg-cyan-500",
    rating: 5,
    text:   "Sudah Platinum sekarang! Diskon 20% terasa banget penghematannya. Riwayat transaksi saya juga lengkap tersimpan, jadi kalau ada masalah pada kendaraan mudah ditelusuri.",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
  );
}

export default function TestimonialSection() {
  return (
    <section id="testimonial" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Testimoni Pengguna
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Apa Kata Mereka yang Sudah<br />
            <span className="text-blue-600">Menggunakan BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Ribuan pemilik bengkel dan pelanggan telah merasakan manfaat nyata
            dari sistem manajemen digital BengkelKu.
          </p>
        </div>

        {/* Grid testimoni */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col">

              {/* Quote icon */}
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <Quote size={16} className="text-blue-400" />
              </div>

              {/* Rating */}
              <StarRating count={t.rating} />

              {/* Teks */}
              <p className="text-slate-600 text-sm leading-relaxed mt-3 mb-5 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Profil */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-black">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                  <p className="text-xs text-slate-400">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { value: "2.400+", label: "Pengguna Aktif" },
              { value: "4.9/5",  label: "Rating Rata-rata" },
              { value: "98%",    label: "Tingkat Kepuasan" },
              { value: "12K+",   label: "Transaksi Tercatat" },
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
