import { TrendingUp, Clock, Shield, Smartphone, BarChart2, Heart } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    color: "bg-blue-600",
    title: "Tingkatkan Pendapatan",
    desc:  "Sistem loyalty mendorong pelanggan untuk terus kembali servis demi mengumpulkan poin dan mendapatkan diskon lebih besar.",
  },
  {
    icon: Clock,
    color: "bg-violet-600",
    title: "Hemat Waktu Operasional",
    desc:  "Tidak perlu lagi pencatatan manual. Semua data terekam otomatis dan bisa diakses kapan saja dari mana saja.",
  },
  {
    icon: Shield,
    color: "bg-emerald-600",
    title: "Data Aman & Terpusat",
    desc:  "Seluruh data pelanggan, transaksi, dan stok tersimpan di cloud dengan keamanan tingkat tinggi menggunakan Supabase.",
  },
  {
    icon: Smartphone,
    color: "bg-amber-500",
    title: "Akses dari Mana Saja",
    desc:  "Tampilan responsif yang dapat digunakan nyaman di desktop maupun perangkat mobile tanpa perlu instalasi aplikasi.",
  },
  {
    icon: BarChart2,
    color: "bg-rose-600",
    title: "Pantau Performa Bisnis",
    desc:  "Dashboard analitik menampilkan statistik pendapatan, total pelanggan, dan transaksi selesai secara real-time.",
  },
  {
    icon: Heart,
    color: "bg-pink-500",
    title: "Tingkatkan Loyalitas",
    desc:  "Sistem tier Bronze hingga Platinum memberikan penghargaan kepada pelanggan setia dengan diskon eksklusif hingga 20%.",
  },
];

const tiers = [
  { name: "Bronze",   disc: "5%",  min: "0",    max: "500",   color: "bg-orange-100 text-orange-700 border-orange-200" },
  { name: "Silver",   disc: "10%", min: "501",  max: "1.500", color: "bg-slate-100 text-slate-600 border-slate-300" },
  { name: "Gold",     disc: "15%", min: "1.501",max: "3.000", color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  { name: "Platinum", disc: "20%", min: "3.001",max: "∞",     color: "bg-blue-100 text-blue-700 border-blue-200" },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Manfaat
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Mengapa Memilih <span className="text-blue-600">BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Dirancang khusus untuk kebutuhan bengkel Indonesia agar bisnis
            kamu tumbuh lebih cepat dan pelanggan semakin setia.
          </p>
        </div>

        {/* Grid benefit */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="flex gap-4 p-5 rounded-2xl hover:bg-slate-50 transition group">
                <div className={`w-11 h-11 ${b.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{b.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tier table */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black mb-2">Sistem Tier & Diskon Member</h3>
            <p className="text-blue-300 text-sm">Semakin banyak bertransaksi, semakin besar diskon yang didapatkan</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiers.map((tier) => (
              <div key={tier.name} className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10 text-center hover:bg-white/15 transition">
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border mb-3 ${tier.color}`}>
                  {tier.name}
                </span>
                <p className="text-3xl font-black text-yellow-400 mb-1">{tier.disc}</p>
                <p className="text-blue-300 text-xs">diskon setiap transaksi</p>
                <div className="mt-3 pt-3 border-t border-white/10">
                  <p className="text-white/60 text-xs">{tier.min} – {tier.max} poin</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-blue-300 text-xs mt-6">
            💡 1 poin = setiap transaksi kelipatan Rp 10.000
          </p>
        </div>

      </div>
    </section>
  );
}
