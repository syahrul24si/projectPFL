import { Star, Clock, Shield, Smile, TrendingUp, Award } from "lucide-react";

const benefits = [
  {
    icon:  Clock,
    color: "bg-blue-600",
    bg:    "bg-blue-50 border-blue-100",
    title: "Pengerjaan Cepat & Tepat",
    desc:  "Estimasi waktu pengerjaan diberikan di awal. Kami menghargai waktu kamu dan berusaha menyelesaikan servis sesuai jadwal.",
  },
  {
    icon:  Shield,
    color: "bg-emerald-600",
    bg:    "bg-emerald-50 border-emerald-100",
    title: "Garansi 30 Hari",
    desc:  "Setiap hasil pengerjaan dijamin selama 30 hari. Jika ada masalah setelah servis, kami tangani tanpa biaya tambahan.",
  },
  {
    icon:  TrendingUp,
    color: "bg-violet-600",
    bg:    "bg-violet-50 border-violet-100",
    title: "Harga Kompetitif",
    desc:  "Kami menawarkan harga yang wajar dan transparan. Tidak ada biaya kejutan — semua diinformasikan sebelum pengerjaan.",
  },
  {
    icon:  Smile,
    color: "bg-amber-500",
    bg:    "bg-amber-50 border-amber-100",
    title: "Layanan Ramah",
    desc:  "Tim kami siap menjelaskan kondisi kendaraan kamu dengan bahasa yang mudah dipahami tanpa istilah teknis yang membingungkan.",
  },
  {
    icon:  Star,
    color: "bg-rose-600",
    bg:    "bg-rose-50 border-rose-100",
    title: "Sparepart Berkualitas",
    desc:  "Kami hanya menggunakan sparepart OEM dan aftermarket terpercaya yang sudah teruji kualitas dan ketahanannya.",
  },
  {
    icon:  Award,
    color: "bg-cyan-600",
    bg:    "bg-cyan-50 border-cyan-100",
    title: "Program Loyalitas Member",
    desc:  "Daftar jadi member dan nikmati diskon servis hingga 20%. Poin otomatis bertambah setiap transaksi — semakin sering servis, semakin besar diskon.",
  },
];

const tiers = [
  { name: "Bronze",   disc: "5%",  poin: "0 – 500 poin",      color: "bg-orange-100 text-orange-700 border-orange-200", bar: "bg-orange-400", w: "25%" },
  { name: "Silver",   disc: "10%", poin: "501 – 1.500 poin",   color: "bg-slate-100 text-slate-600 border-slate-300",    bar: "bg-slate-400",  w: "50%" },
  { name: "Gold",     disc: "15%", poin: "1.501 – 3.000 poin", color: "bg-yellow-100 text-yellow-700 border-yellow-200", bar: "bg-yellow-400", w: "75%" },
  { name: "Platinum", disc: "20%", poin: "> 3.000 poin",       color: "bg-blue-100 text-blue-700 border-blue-200",       bar: "bg-blue-500",   w: "100%" },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Keunggulan Kami
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Mengapa Pelanggan Memilih<br />
            <span className="text-blue-600">BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Kami berkomitmen memberikan pengalaman servis terbaik yang membuat
            kamu tenang dan kendaraan kamu kembali prima.
          </p>
        </div>

        {/* Grid manfaat */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title}
                className={`flex gap-4 p-5 rounded-2xl border hover:shadow-md transition-all ${b.bg}`}>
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

        {/* Tier member */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black mb-2">Program Loyalitas Member BengkelKu</h3>
            <p className="text-blue-300 text-sm">
              Semakin sering servis di BengkelKu, semakin besar diskon yang kamu dapatkan
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {tiers.map((tier) => (
              <div key={tier.name}
                className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10 text-center hover:bg-white/15 transition">
                <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full border mb-3 ${tier.color}`}>
                  {tier.name}
                </span>
                <p className="text-4xl font-black text-yellow-400 mb-1">{tier.disc}</p>
                <p className="text-blue-300 text-xs mb-3">diskon setiap servis</p>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
                  <div className={`h-full ${tier.bar} rounded-full`} style={{ width: tier.w }} />
                </div>
                <p className="text-white/50 text-xs">{tier.poin}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/10 rounded-2xl px-6 py-4 border border-white/10">
            <p className="text-blue-200 text-sm text-center">
              💡 <span className="text-white font-bold">Cara mendapat poin:</span>{" "}
              setiap servis senilai kelipatan Rp 10.000 = 1 poin &nbsp;·&nbsp;{" "}
              <span className="text-yellow-400 font-bold">Poin bertambah otomatis setiap transaksi selesai ✓</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
