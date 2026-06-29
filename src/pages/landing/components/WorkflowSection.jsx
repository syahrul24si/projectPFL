import { Link } from "react-router-dom";
import { PhoneCall, CarFront, Wrench, CheckCircle, ArrowRight, UserPlus, Star } from "lucide-react";

const serviceFlow = [
  {
    step:  "01",
    icon:  PhoneCall,
    color: "bg-blue-600",
    title: "Hubungi atau Datang Langsung",
    desc:  "Kamu bisa menghubungi kami via telepon untuk booking atau langsung datang ke bengkel. Kami siap menerima kendaraanmu.",
  },
  {
    step:  "02",
    icon:  CarFront,
    color: "bg-violet-600",
    title: "Diagnosa Kendaraan",
    desc:  "Mekanik kami melakukan pemeriksaan awal dan memberikan estimasi biaya serta waktu pengerjaan sebelum servis dimulai.",
  },
  {
    step:  "03",
    icon:  Wrench,
    color: "bg-amber-500",
    title: "Proses Pengerjaan",
    desc:  "Servis dikerjakan oleh mekanik berpengalaman menggunakan peralatan modern dan sparepart berkualitas.",
  },
  {
    step:  "04",
    icon:  CheckCircle,
    color: "bg-emerald-600",
    title: "Selesai & Kendaraan Siap",
    desc:  "Kendaraan diperiksa ulang sebelum diserahkan. Kamu mendapat laporan pengerjaan dan garansi 30 hari.",
  },
];

const memberFlow = [
  {
    step:  "01",
    icon:  UserPlus,
    color: "bg-blue-600",
    title: "Daftar Member Gratis",
    desc:  "Daftar akun member BengkelKu secara gratis. Langsung dapat tier Bronze dan mulai kumpulkan poin.",
  },
  {
    step:  "02",
    icon:  Wrench,
    color: "bg-violet-600",
    title: "Lakukan Servis",
    desc:  "Setiap kali servis di BengkelKu, kamu otomatis mendapat poin dari total biaya pengerjaan.",
  },
  {
    step:  "03",
    icon:  Star,
    color: "bg-yellow-500",
    title: "Kumpulkan Poin",
    desc:  "Poin menentukan tier kamu — Bronze, Silver, Gold, hingga Platinum. Semakin tinggi tier, semakin besar diskon.",
  },
  {
    step:  "04",
    icon:  CheckCircle,
    color: "bg-emerald-600",
    title: "Nikmati Diskon",
    desc:  "Diskon otomatis diterapkan saat kamu servis berikutnya. Tidak perlu kode promo, langsung terpotong.",
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Alur Servis
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Bagaimana Proses <span className="text-blue-600">Servis di BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Kami membuat proses servis kendaraan jadi mudah, transparan,
            dan nyaman dari awal hingga akhir.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Alur servis kendaraan */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Wrench size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-black text-slate-900">Alur Servis Kendaraan</h3>
                <p className="text-xs text-slate-400">Proses dari datang hingga kendaraan siap</p>
              </div>
            </div>

            <div>
              {serviceFlow.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      {i < serviceFlow.length - 1 && <div className="w-0.5 h-10 bg-slate-200 mt-2" />}
                    </div>
                    <div className="pb-6">
                      <span className="text-xs font-black text-slate-400">LANGKAH {item.step}</span>
                      <h4 className="font-bold text-slate-900 mt-0.5 mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link to="/register"
              className="mt-2 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow-md shadow-blue-200">
              Daftar Member Sekarang <ArrowRight size={15} />
            </Link>
          </div>

          {/* Alur program member */}
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                <Star size={18} className="text-slate-900" />
              </div>
              <div>
                <h3 className="font-black text-white">Program Loyalitas Member</h3>
                <p className="text-xs text-blue-300">Servis lebih sering, diskon lebih besar</p>
              </div>
              <span className="ml-auto text-xs bg-yellow-400/20 text-yellow-400 font-bold px-3 py-1.5 rounded-full border border-yellow-400/30">
                Gratis
              </span>
            </div>

            <div>
              {memberFlow.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      {i < memberFlow.length - 1 && <div className="w-0.5 h-10 bg-white/20 mt-2" />}
                    </div>
                    <div className="pb-6">
                      <span className="text-xs font-black text-blue-400">LANGKAH {item.step}</span>
                      <h4 className="font-bold text-white mt-0.5 mb-1">{item.title}</h4>
                      <p className="text-blue-300 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link to="/register"
              className="mt-2 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-sm px-6 py-3 rounded-xl transition shadow-md">
              Daftar Member Sekarang <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
