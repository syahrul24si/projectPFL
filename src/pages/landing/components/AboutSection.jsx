import { CheckCircle, Wrench } from "lucide-react";

const points = [
  "Pencatatan transaksi digital yang terstruktur dan mudah ditelusuri",
  "Manajemen stok sparepart secara real-time dengan status stok otomatis",
  "Data pelanggan terpusat dengan sistem loyalitas berbasis poin",
  "Monitoring mekanik dan penugasan servis yang lebih terorganisir",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Kiri: visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                  <Wrench size={24} className="text-yellow-400" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-black text-lg">BengkelKu</h3>
                  <p className="text-blue-200 text-sm">Management System</p>
                </div>
              </div>

              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Dari pencatatan manual yang memakan waktu, menjadi sistem digital
                yang efisien dan akurat.
              </p>

              {/* Before vs After */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="text-red-300 text-xs font-bold mb-2">❌ Sebelum</p>
                  <ul className="text-blue-200 text-xs space-y-1.5">
                    <li>Catatan manual</li>
                    <li>Data tidak terstruktur</li>
                    <li>Sulit monitoring stok</li>
                    <li>Tidak ada loyalty</li>
                  </ul>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="text-green-300 text-xs font-bold mb-2">✅ Sesudah</p>
                  <ul className="text-blue-100 text-xs space-y-1.5">
                    <li>Sistem digital</li>
                    <li>Data terpusat</li>
                    <li>Stok real-time</li>
                    <li>Poin & tier otomatis</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Stat floating */}
            <div className="absolute -bottom-5 right-8 bg-white rounded-2xl shadow-xl border border-slate-100 px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">⭐</span>
              </div>
              <div>
                <p className="text-slate-900 font-black text-lg leading-none">98%</p>
                <p className="text-slate-500 text-xs">Tingkat Kepuasan</p>
              </div>
            </div>
          </div>

          {/* Kanan: teks */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
              Tentang Aplikasi
            </div>

            <h2 className="text-4xl font-black text-slate-900 leading-tight mb-5">
              Solusi Digital untuk <span className="text-blue-600">Bengkel Modern</span>
            </h2>

            <p className="text-slate-500 leading-relaxed mb-7">
              BengkelKu hadir untuk menjawab tantangan pengelolaan bengkel yang masih
              dilakukan secara manual. Dengan platform ini, seluruh operasional bengkel
              dapat dikelola dari satu dashboard yang terintegrasi dan mudah digunakan.
            </p>

            <ul className="space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={13} className="text-blue-600" />
                  </div>
                  <span className="text-slate-600 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
