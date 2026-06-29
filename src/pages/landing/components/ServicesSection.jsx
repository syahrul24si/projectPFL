import { Link } from "react-router-dom";
import { Wrench, Settings, Zap, Circle, Battery, Disc, ArrowRight, Clock, CheckCircle } from "lucide-react";

const services = [
  {
    icon:     Zap,
    color:    "bg-amber-100 text-amber-600",
    iconBig:  "bg-amber-500",
    name:     "Ganti Oli",
    category: "Perawatan Rutin",
    desc:     "Penggantian oli mesin dengan pelumas berkualitas tinggi. Menjaga performa mesin tetap optimal dan umur panjang.",
    price:    "Rp 85.000",
    duration: "30 menit",
    points:   ["Oli mesin berkualitas tinggi", "Termasuk filter oli", "Mekanik berpengalaman", "Garansi pengerjaan"],
  },
  {
    icon:     Settings,
    color:    "bg-blue-100 text-blue-600",
    iconBig:  "bg-blue-600",
    name:     "Servis Mesin",
    category: "Servis Besar",
    desc:     "Pengecekan dan perbaikan menyeluruh pada komponen mesin. Cocok untuk kendaraan yang sudah lama tidak diservis.",
    price:    "Rp 350.000",
    duration: "2–3 jam",
    points:   ["Diagnosa mesin lengkap", "Penggantian komponen rusak", "Penyetelan ulang mesin", "Uji coba pasca servis"],
  },
  {
    icon:     Wrench,
    color:    "bg-emerald-100 text-emerald-600",
    iconBig:  "bg-emerald-600",
    name:     "Tune Up",
    category: "Perawatan Rutin",
    desc:     "Perawatan menyeluruh meliputi busi, filter udara, karburator, dan penyetelan mesin agar performa kembali prima.",
    price:    "Rp 175.000",
    duration: "1–2 jam",
    points:   ["Penggantian busi & filter", "Servis karburator", "Penyetelan mesin", "Cek sistem pengapian"],
  },
  {
    icon:     Circle,
    color:    "bg-violet-100 text-violet-600",
    iconBig:  "bg-violet-600",
    name:     "Spooring",
    category: "Ban & Roda",
    desc:     "Penyetelan sudut roda agar kendaraan berjalan lurus dan stabil. Mencegah ban cepat aus dan meningkatkan keselamatan.",
    price:    "Rp 120.000",
    duration: "45 menit",
    points:   ["Penyetelan sudut camber & caster", "Pengecekan kondisi ban", "Uji keseimbangan roda", "Rekomendasi rotasi ban"],
  },
  {
    icon:     Battery,
    color:    "bg-rose-100 text-rose-600",
    iconBig:  "bg-rose-600",
    name:     "Ganti Aki",
    category: "Kelistrikan",
    desc:     "Penggantian baterai kendaraan dengan aki berkualitas bergaransi resmi. Proses cepat dan sistem kelistrikan terjamin.",
    price:    "Rp 450.000",
    duration: "20 menit",
    points:   ["Aki bergaransi resmi", "Cek sistem kelistrikan", "Pemasangan profesional", "Garansi 12 bulan"],
  },
  {
    icon:     Disc,
    color:    "bg-cyan-100 text-cyan-600",
    iconBig:  "bg-cyan-600",
    name:     "Servis Rem",
    category: "Keselamatan",
    desc:     "Pengecekan dan penggantian kampas rem, minyak rem, serta penyetelan sistem pengereman untuk keselamatan berkendara.",
    price:    "Rp 150.000",
    duration: "1 jam",
    points:   ["Penggantian kampas rem", "Cek minyak rem", "Penyetelan sistem rem", "Uji keamanan pengereman"],
  },
];

const categories = ["Semua", "Perawatan Rutin", "Servis Besar", "Ban & Roda", "Kelistrikan", "Keselamatan"];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Layanan Kami
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Jasa Servis Unggulan<br />
            <span className="text-blue-600">BengkelKu</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Ditangani oleh mekanik berpengalaman menggunakan peralatan modern.
            Semua layanan tersedia dengan harga transparan dan garansi pengerjaan.
          </p>
        </div>

        {/* Keunggulan singkat */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: CheckCircle, text: "Mekanik Bersertifikat",  color: "text-blue-600",   bg: "bg-blue-50" },
            { icon: Clock,       text: "Pengerjaan Tepat Waktu", color: "text-emerald-600", bg: "bg-emerald-50" },
            { icon: Wrench,      text: "Peralatan Modern",       color: "text-violet-600",  bg: "bg-violet-50" },
            { icon: CheckCircle, text: "Garansi Pengerjaan",     color: "text-amber-600",   bg: "bg-amber-50" },
          ].map(({ icon: Icon, text, color, bg }) => (
            <div key={text} className={`${bg} rounded-2xl px-4 py-4 flex items-center gap-3`}>
              <Icon size={18} className={color} />
              <span className="text-sm font-semibold text-slate-700">{text}</span>
            </div>
          ))}
        </div>

        {/* Grid layanan */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group overflow-hidden">

                {/* Header card */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center`}>
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                      {s.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 mb-1">{s.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>

                  <ul className="space-y-1.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer card */}
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Mulai dari</p>
                    <p className="font-black text-blue-600 text-lg">{s.price}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock size={13} />
                    {s.duration}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA bawah */}
        <div className="text-center">
          <p className="text-slate-500 text-sm mb-4">
            Ingin memesan layanan servis? Daftar sebagai member dan dapatkan diskon eksklusif!
          </p>
          <Link to="/register"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl transition shadow-lg shadow-blue-200 text-sm">
            Daftar & Pesan Sekarang <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
