import { Link } from "react-router-dom";
import { ArrowRight, Wrench, PhoneCall, MapPin } from "lucide-react";

export default function CTASection() {
  return (
    <section id="cta" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Dua CTA card sejajar */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* CTA daftar member */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full" />

            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center mb-5">
                <Wrench size={22} className="text-yellow-400" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                Daftar Member & Dapat Diskon
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed mb-6">
                Bergabung sebagai member BengkelKu gratis dan nikmati diskon
                servis otomatis mulai dari 5% hingga 20% setiap kali servis.
              </p>
              <ul className="space-y-2 mb-6">
                {["Diskon hingga 20% setiap servis", "Poin otomatis setiap transaksi", "Riwayat servis tersimpan rapi", "Bisa pesan sparepart online"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-blue-100">
                    <span className="text-yellow-400 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register"
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black px-6 py-3.5 rounded-xl transition shadow-lg text-sm">
                Daftar Member Gratis <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* CTA hubungi */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
              <PhoneCall size={22} className="text-blue-600" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-3">
              Hubungi atau Kunjungi Kami
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Tidak perlu ribet. Kamu bisa langsung datang ke bengkel atau
              hubungi kami via telepon untuk booking jadwal servis.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-100">
                <MapPin size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-700 mb-0.5">Alamat</p>
                  <p className="text-xs text-slate-500">Jl. Soekarno-Hatta No. 45, Pekanbaru, Riau</p>
                  <p className="text-xs text-slate-400 mt-1">Senin–Jumat 08.00–17.00 · Sabtu 08.00–15.00</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-slate-100">
                <PhoneCall size={16} className="text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-700 mb-0.5">Telepon</p>
                  <p className="text-xs text-slate-500">+62 812-3456-7890</p>
                </div>
              </div>
            </div>

            <Link to="/register"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl transition shadow-md shadow-blue-200 text-sm">
              Daftar Member Gratis <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Banner bawah */}
        <div className="bg-slate-900 rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-black">Kendaraanmu Butuh Servis? Kami Siap Membantu.</p>
            <p className="text-slate-400 text-sm mt-1">Mekanik berpengalaman · Harga transparan · Garansi 30 hari</p>
          </div>
          <Link to="/register"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black px-6 py-3 rounded-xl transition text-sm">
            Daftar Member <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
