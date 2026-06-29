import { Users, Wrench, Star, CheckCircle } from "lucide-react";

const stats = [
  {
    icon:  Users,
    value: "2.400+",
    label: "Pelanggan Setia",
    desc:  "Pelanggan aktif yang mempercayakan kendaraannya kepada BengkelKu",
    color: "bg-blue-600",
  },
  {
    icon:  CheckCircle,
    value: "12.000+",
    label: "Kendaraan Diservis",
    desc:  "Total kendaraan yang telah berhasil kami tangani dengan tuntas",
    color: "bg-emerald-600",
  },
  {
    icon:  Star,
    value: "4.9/5",
    label: "Rating Kepuasan",
    desc:  "Penilaian rata-rata dari pelanggan kami yang puas dengan hasil servis",
    color: "bg-amber-500",
  },
  {
    icon:  Wrench,
    value: "10+",
    label: "Tahun Pengalaman",
    desc:  "Lebih dari satu dekade kami melayani warga Pekanbaru dan sekitarnya",
    color: "bg-violet-600",
  },
];

export default function StatisticSection() {
  return (
    <section id="statistics" className="py-16 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-full mb-4 border border-white/20">
            Pencapaian Kami
          </div>
          <h2 className="text-3xl font-black text-white mb-3">
            Dipercaya Ribuan Pelanggan<br />
            <span className="text-yellow-400">di Pekanbaru & Sekitarnya</span>
          </h2>
          <p className="text-blue-200 text-sm max-w-lg mx-auto">
            Angka-angka ini bukan sekadar statistik — ini adalah kepercayaan
            yang terus kami jaga setiap hari.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map(({ icon: Icon, value, label, desc, color }) => (
            <div key={label}
              className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition text-center">
              <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <Icon size={22} className="text-white" />
              </div>
              <p className="text-4xl font-black text-white mb-1">{value}</p>
              <p className="text-yellow-300 font-bold text-sm mb-2">{label}</p>
              <p className="text-blue-200 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Keunggulan bengkel */}
        <div className="bg-white/10 rounded-2xl p-6 border border-white/10">
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            {[
              { emoji: "🔧", title: "Mekanik Bersertifikat",  desc: "Semua mekanik kami telah melewati pelatihan dan uji kompetensi resmi" },
              { emoji: "🛡️", title: "Garansi Pengerjaan",     desc: "Setiap pekerjaan servis dijamin selama 30 hari setelah pengerjaan selesai" },
              { emoji: "💰", title: "Harga Transparan",       desc: "Estimasi biaya diberikan di awal, tidak ada biaya tersembunyi" },
            ].map(({ emoji, title, desc }) => (
              <div key={title}>
                <div className="text-3xl mb-2">{emoji}</div>
                <p className="text-white font-bold text-sm mb-1">{title}</p>
                <p className="text-blue-200 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
