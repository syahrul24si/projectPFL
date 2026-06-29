import { CheckCircle, MapPin, Clock, Phone } from "lucide-react";

const keunggulan = [
  "Mekanik bersertifikat dengan pengalaman lebih dari 10 tahun",
  "Menggunakan sparepart berkualitas OEM dan aftermarket terpercaya",
  "Estimasi biaya diberikan sebelum pengerjaan dimulai",
  "Ruang tunggu nyaman dengan Wi-Fi gratis untuk pelanggan",
  "Program loyalitas member dengan diskon hingga 20% setiap servis",
];

const jamOperasional = [
  { hari: "Senin – Jumat", jam: "08.00 – 17.00 WIB" },
  { hari: "Sabtu",         jam: "08.00 – 15.00 WIB" },
  { hari: "Minggu",        jam: "Tutup" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Kiri: info bengkel */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white mb-6">
              <h3 className="font-black text-2xl mb-2">BengkelKu</h3>
              <p className="text-blue-200 text-sm mb-6">Bengkel Terpercaya Sejak 2014</p>

              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Kami adalah bengkel kendaraan roda dua dan roda empat yang telah
                melayani ribuan pelanggan di Pekanbaru dan sekitarnya selama lebih
                dari 10 tahun. Kepuasan pelanggan adalah prioritas utama kami.
              </p>

              {/* Jam operasional */}
              <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={15} className="text-yellow-400" />
                  <p className="text-xs font-bold text-yellow-400">Jam Operasional</p>
                </div>
                {jamOperasional.map((j) => (
                  <div key={j.hari} className="flex justify-between py-1.5 border-b border-white/10 last:border-0">
                    <span className="text-blue-200 text-xs">{j.hari}</span>
                    <span className={`text-xs font-semibold ${j.jam === "Tutup" ? "text-red-300" : "text-white"}`}>
                      {j.jam}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info kontak */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <MapPin size={16} className="text-blue-600 mb-2" />
                <p className="text-xs font-bold text-slate-700 mb-1">Alamat</p>
                <p className="text-xs text-slate-500 leading-relaxed">Jl. Soekarno-Hatta No. 45, Pekanbaru, Riau</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <Phone size={16} className="text-blue-600 mb-2" />
                <p className="text-xs font-bold text-slate-700 mb-1">Telepon / WA</p>
                <p className="text-xs text-slate-500">+62 812-3456-7890</p>
              </div>
            </div>

            {/* Floating stat */}
            <div className="absolute -bottom-2 right-4 bg-white rounded-2xl shadow-xl border border-slate-100 px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">⭐</span>
              </div>
              <div>
                <p className="text-slate-900 font-black text-lg leading-none">4.9/5</p>
                <p className="text-slate-500 text-xs">Rating Pelanggan</p>
              </div>
            </div>
          </div>

          {/* Kanan: teks */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
              Tentang Kami
            </div>

            <h2 className="text-4xl font-black text-slate-900 leading-tight mb-5">
              Bengkel Terpercaya untuk <span className="text-blue-600">Kendaraan Kesayanganmu</span>
            </h2>

            <p className="text-slate-500 leading-relaxed mb-6">
              BengkelKu berdiri sejak 2014 dengan visi memberikan layanan servis
              kendaraan yang profesional, jujur, dan terjangkau. Kami melayani
              servis rutin hingga perbaikan besar dengan standar kualitas tinggi.
            </p>

            <p className="text-slate-500 leading-relaxed mb-7">
              Didukung mekanik bersertifikat dan peralatan modern, setiap kendaraan
              yang masuk ke bengkel kami ditangani dengan penuh perhatian dan ketelitian.
            </p>

            <ul className="space-y-3">
              {keunggulan.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={13} className="text-blue-600" />
                  </div>
                  <span className="text-slate-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
