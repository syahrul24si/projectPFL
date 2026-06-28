import { Link } from "react-router-dom";
import {
  UserPlus, LayoutDashboard, Package, ClipboardList,
  Star, ArrowRight, CheckCircle,
} from "lucide-react";

const adminFlow = [
  {
    step:  "01",
    icon:  UserPlus,
    color: "bg-blue-600",
    title: "Daftar & Login",
    desc:  "Buat akun admin, login, lalu set role menjadi admin melalui panel Supabase.",
  },
  {
    step:  "02",
    icon:  Package,
    color: "bg-violet-600",
    title: "Tambah Data Master",
    desc:  "Input data mekanik dan sparepart yang tersedia di bengkel kamu.",
  },
  {
    step:  "03",
    icon:  ClipboardList,
    color: "bg-emerald-600",
    title: "Kelola Transaksi",
    desc:  "Pantau dan ubah status transaksi pelanggan dari pending hingga selesai.",
  },
  {
    step:  "04",
    icon:  LayoutDashboard,
    color: "bg-amber-500",
    title: "Monitor Dashboard",
    desc:  "Lihat statistik pendapatan, pelanggan aktif, dan performa bisnis secara real-time.",
  },
];

const memberFlow = [
  {
    step:  "01",
    icon:  UserPlus,
    color: "bg-blue-600",
    title: "Daftar Member",
    desc:  "Buat akun member gratis, otomatis dapat tier Bronze dan mulai mengumpulkan poin.",
  },
  {
    step:  "02",
    icon:  Package,
    color: "bg-violet-600",
    title: "Buat Pesanan",
    desc:  "Pilih sparepart yang tersedia dan buat pesanan langsung dari dashboard member.",
  },
  {
    step:  "03",
    icon:  Star,
    color: "bg-yellow-500",
    title: "Kumpulkan Poin",
    desc:  "Setiap transaksi selesai, poin otomatis bertambah dan tier bisa meningkat.",
  },
  {
    step:  "04",
    icon:  CheckCircle,
    color: "bg-emerald-600",
    title: "Nikmati Diskon",
    desc:  "Gunakan diskon otomatis berdasarkan tier saat melakukan transaksi berikutnya.",
  },
];

function FlowCard({ step, icon: Icon, color, title, desc, isLast }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md`}>
          <Icon size={20} className="text-white" />
        </div>
        {!isLast && <div className="w-0.5 h-10 bg-slate-200 mt-2" />}
      </div>
      <div className="pb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-black text-slate-400">LANGKAH {step}</span>
        </div>
        <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            Alur Penggunaan
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Bagaimana Cara <span className="text-blue-600">Menggunakan BengkelKu?</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            BengkelKu dirancang untuk dua jenis pengguna — Admin Bengkel dan Member Pelanggan.
            Masing-masing memiliki alur yang sederhana dan intuitif.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Alur Admin */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <LayoutDashboard size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-black text-slate-900">Alur Admin Bengkel</h3>
                <p className="text-xs text-slate-400">Kelola seluruh operasional bengkel</p>
              </div>
              <span className="ml-auto text-xs bg-blue-100 text-blue-700 font-bold px-3 py-1.5 rounded-full">
                Admin
              </span>
            </div>

            <div>
              {adminFlow.map((item, i) => (
                <FlowCard key={item.step} {...item} isLast={i === adminFlow.length - 1} />
              ))}
            </div>

            <Link to="/register"
              className="mt-2 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow-md shadow-blue-200">
              Daftar sebagai Admin <ArrowRight size={15} />
            </Link>
          </div>

          {/* Alur Member */}
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                <Star size={18} className="text-slate-900" />
              </div>
              <div>
                <h3 className="font-black text-white">Alur Member Pelanggan</h3>
                <p className="text-xs text-blue-300">Servis, poin, dan nikmati diskon</p>
              </div>
              <span className="ml-auto text-xs bg-yellow-400/20 text-yellow-400 font-bold px-3 py-1.5 rounded-full border border-yellow-400/30">
                Member
              </span>
            </div>

            <div>
              {memberFlow.map((item, i) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <item.icon size={20} className="text-white" />
                    </div>
                    {i < memberFlow.length - 1 && (
                      <div className="w-0.5 h-10 bg-white/20 mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-blue-400">LANGKAH {item.step}</span>
                    </div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-blue-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/register"
              className="mt-2 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-sm px-6 py-3 rounded-xl transition shadow-md">
              Daftar sebagai Member <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
