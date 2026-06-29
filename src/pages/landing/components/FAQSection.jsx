import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Layanan apa saja yang tersedia di BengkelKu?",
    a: "BengkelKu menyediakan berbagai layanan servis kendaraan, antara lain: Ganti Oli, Servis Mesin, Tune Up, Spooring, Ganti Aki, dan Servis Rem. Kami melayani kendaraan roda dua dan roda empat.",
  },
  {
    q: "Berapa lama waktu pengerjaan servis?",
    a: "Waktu pengerjaan bervariasi tergantung jenis servis. Ganti Oli sekitar 30 menit, Tune Up 1–2 jam, Servis Mesin 2–3 jam, Spooring 45 menit, Ganti Aki 20 menit, dan Servis Rem sekitar 1 jam. Estimasi waktu diberikan sebelum pengerjaan dimulai.",
  },
  {
    q: "Apakah ada garansi setelah servis?",
    a: "Ya. Semua hasil pengerjaan dijamin selama 30 hari. Jika terjadi masalah yang berhubungan dengan pekerjaan kami dalam periode tersebut, kamu bisa kembali dan kami tangani tanpa biaya tambahan.",
  },
  {
    q: "Apakah bisa booking terlebih dahulu?",
    a: "Tentu bisa. Kamu bisa menghubungi kami via telepon di nomor +62 812-3456-7890 untuk melakukan booking. Dengan booking, kendaraanmu akan langsung ditangani sesuai jadwal tanpa perlu menunggu lama.",
  },
  {
    q: "Sparepart apa yang digunakan di BengkelKu?",
    a: "Kami menggunakan sparepart OEM (Original Equipment Manufacturer) dan aftermarket berkualitas dari merek-merek terpercaya. Semua sparepart yang digunakan akan diinformasikan sebelum pemasangan.",
  },
  {
    q: "Bagaimana cara bergabung menjadi member?",
    a: "Daftar akun member gratis melalui tombol 'Daftar Member' di halaman ini. Setelah terdaftar, kamu langsung mendapat tier Bronze dan bisa mulai mengumpulkan poin setiap kali servis di BengkelKu.",
  },
  {
    q: "Apa keuntungan menjadi member BengkelKu?",
    a: "Sebagai member, kamu akan mendapat poin setiap kali servis. Poin menentukan tier — Bronze (diskon 5%), Silver (diskon 10%), Gold (diskon 15%), Platinum (diskon 20%). Diskon otomatis diterapkan tanpa perlu kode promo.",
  },
  {
    q: "Di mana lokasi BengkelKu?",
    a: "BengkelKu berlokasi di Jl. Soekarno-Hatta No. 45, Pekanbaru, Riau. Jam operasional kami Senin–Jumat pukul 08.00–17.00 WIB dan Sabtu pukul 08.00–15.00 WIB. Hari Minggu kami tutup.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(i) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            FAQ
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Pertanyaan yang Sering<br />
            <span className="text-blue-600">Ditanyakan</span>
          </h2>
          <p className="text-slate-500 text-sm">
            Masih ada pertanyaan? Hubungi kami langsung via telepon atau
            email ke bengkelku@gmail.com
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                openIndex === i
                  ? "border-blue-200 shadow-sm shadow-blue-100"
                  : "border-slate-100 hover:border-slate-200"
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
              >
                <span className={`font-bold text-sm transition-colors ${
                  openIndex === i ? "text-blue-600" : "text-slate-900"
                }`}>
                  {faq.q}
                </span>
                <ChevronDown size={18}
                  className={`flex-shrink-0 transition-transform text-slate-400 ${
                    openIndex === i ? "rotate-180 text-blue-500" : ""
                  }`}
                />
              </button>

              {openIndex === i && (
                <div className="px-6 pb-5">
                  <div className="h-px bg-slate-100 mb-4" />
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
