import { TrendingUp, Clock, Shield, Smartphone, BarChart2, Heart } from "lucide-react";

const benefits = [
  {
    icon:  TrendingUp,
    color: "bg-blue-600",
    bg:    "bg-blue-50 border-blue-100",
    title: "Tingkatkan Pendapatan",
    desc:  "Sistem loyalty mendorong pelanggan kembali servis untuk mengumpulkan poin & mendapat diskon lebih besar.",
  },
  {
    icon:  Clock,
    color: "bg-violet-600",
    bg:    "bg-violet-50 border-violet-100",
    title: "Hemat Waktu Operasional",
    desc:  "Tidak perlu pencatatan manual. Semua data terekam otomatis dan bisa diakses kapan saja dari mana saja.",
  },
  {
    icon:  Shield,
    color: "bg-emerald-600",
    bg:    "bg-emerald-50 border-emerald-100",
    title: "Data Lebih Terorganisir",
    desc:  "Seluruh data pelanggan, transaksi, dan stok tersimpan di cloud dan mudah dicari kapanpun dibutuhkan.",
  },
  {
    icon:  Smartphone,
    color: "bg-amber-500",
    bg:    "bg-amber-50 border-amber-100",
    title: "Akses dari Mana Saja",
    desc:  "Tampilan responsif untuk desktop dan mobile. Pantau bengkel tanpa perlu instalasi aplikasi tambahan.",
  },
  {
    icon:  BarChart2,
    color: "bg-rose-600",
    bg:    "bg-rose-50 border-rose-100",
    title: "Proses Transaksi Lebih Mudah",
    desc:  "Input transaksi cepat, diskon otomatis dihitung berdasarkan tier, poin langsung terakumulasi.",
  },
  {
    icon:  Heart,
    color: "bg-pink-500",
    bg:    "bg-pink-50 border-pink-100",
    title: "Pelanggan Mendapat Loyalty",
    desc:  "Sistem tier Bronze–Platinum memberi diskon eksklusif hingga 20% untuk pelanggan yang loyal.",
  },
];

const tiers = [
  { name: "Bronze",   disc: "5%",  poin: "0 – 500",      color: "bg-orange-100 text-orange-700 border-orange-200", bar: "bg-orange-400", w: "25%" },
  { name: "Silver",   disc: "10%", poin: "501 – 1.500",   color: "bg-slate-100 text-slate-600 border-slate-300",    bar: "bg-slate-400",  w: "50%" },
  { name: "Gold",     disc: "15%", poin: "1.501 – 3.000", color: "bg-yellow-100 text-yellow-700 border-yellow-200", bar: "bg-yellow-400", w: "75%" },
  { name: "Platinum", disc: "20%", poin: "> 3.000",       color: "bg-blue-100 text-blue-700 border-blue-200",       bar: "bg-blue-500",   w: "100%" },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Mengapa BengkelKu?
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Keuntungan Menggunakan<br />
            <span className="text-blue-600">BengkelKu</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Dirancang khusus untuk kebutuhan bengkel Indonesia agar bisnis
            kamu tumbuh lebih cepat dan pelanggan semakin setia.
          </p>
        </div>

        {/* Grid manfaat */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title}
                className={`flex gap-4 p-5 rounded-2xl border hover:shadow-md transition-all group ${b.bg}`}>
                <div className={`w-11 h-11 ${b.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1 text-sm">{b.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tier section */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black mb-2">Sistem Tier & Diskon Member</h3>
            <p className="text-blue-300 text-sm">Semakin banyak bertransaksi, semakin besar diskon yang kamu dapatkan</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {tiers.map((tier) => (
              <div key={tier.name}
                className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10 text-center hover:bg-white/15 transition">
                <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full border mb-3 ${tier.color}`}>
                  {tier.name}
                </span>
                <p className="text-4xl font-black text-yellow-400 mb-1">{tier.disc}</p>
                <p className="text-blue-300 text-xs mb-3">diskon per transaksi</p>
                {/* Progress bar */}
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${tier.bar} rounded-full`} style={{ width: tier.w }} />
                </div>
                <p className="text-white/50 text-xs mt-2">{tier.poin} poin</p>
              </div>
            ))}
          </div>

          <div className="bg-white/10 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border border-white/10">
            <p className="text-blue-200 text-sm">
              💡 <span className="text-white font-bold">Cara mendapat poin:</span> setiap transaksi kelipatan Rp 10.000 = 1 poin
            </p>
            <span className="text-yellow-400 text-xs font-bold whitespace-nowrap">
              Poin & tier diperbarui otomatis ✓
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
