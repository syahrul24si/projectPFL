import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Apakah BengkelKu gratis untuk digunakan?",
    a: "Ya, BengkelKu gratis untuk digunakan. Kamu bisa mendaftar dan langsung menggunakan semua fitur tanpa biaya apapun. Tidak ada kartu kredit yang dibutuhkan untuk memulai.",
  },
  {
    q: "Apakah data bengkel saya aman tersimpan di BengkelKu?",
    a: "Sangat aman. BengkelKu menggunakan Supabase sebagai backend dengan enkripsi data dan autentikasi yang kuat. Seluruh data tersimpan di cloud dan hanya bisa diakses oleh akun yang berwenang.",
  },
  {
    q: "Bagaimana cara sistem poin dan tier bekerja?",
    a: "Setiap transaksi yang selesai memberikan 1 poin untuk setiap kelipatan Rp 10.000 dari total pembayaran. Poin yang terkumpul menentukan tier: Bronze (0–500 poin, diskon 5%), Silver (501–1.500, diskon 10%), Gold (1.501–3.000, diskon 15%), dan Platinum (>3.000, diskon 20%). Poin dan tier diperbarui otomatis.",
  },
  {
    q: "Apakah BengkelKu bisa diakses dari smartphone?",
    a: "Tentu. BengkelKu menggunakan desain responsif yang dapat diakses nyaman dari browser di smartphone, tablet, maupun desktop tanpa perlu mengunduh aplikasi apapun.",
  },
  {
    q: "Berapa banyak data yang bisa disimpan di BengkelKu?",
    a: "BengkelKu tidak membatasi jumlah data yang bisa kamu simpan. Kamu bisa menambahkan pelanggan, mekanik, sparepart, dan transaksi sebanyak yang dibutuhkan oleh operasional bengkel kamu.",
  },
  {
    q: "Apakah ada perbedaan antara akun Admin dan Member?",
    a: "Ya. Akun Admin memiliki akses penuh ke seluruh fitur manajemen: kelola pelanggan, mekanik, sparepart, transaksi, dan dashboard analitik. Akun Member hanya bisa melihat riwayat pesanan sendiri, membuat pesanan sparepart, dan memantau poin serta tier loyalty mereka.",
  },
  {
    q: "Bagaimana cara mengubah role akun menjadi Admin?",
    a: "Setelah registrasi, semua akun otomatis mendapat role Member. Untuk mengubah menjadi Admin, buka Supabase Dashboard → Table Editor → tabel profiles → ubah kolom role menjadi 'admin' untuk akun yang diinginkan.",
  },
  {
    q: "Apakah BengkelKu bisa digunakan untuk bengkel dengan banyak mekanik?",
    a: "Tentu. BengkelKu mendukung pengelolaan data mekanik tanpa batas dengan spesialis dan status kehadiran yang bisa dikelola secara individual. Cocok untuk bengkel kecil hingga bengkel dengan puluhan mekanik.",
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

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4">
            FAQ
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Pertanyaan yang Sering<br />
            <span className="text-blue-600">Ditanyakan</span>
          </h2>
          <p className="text-slate-500 text-sm">
            Belum menemukan jawaban yang kamu cari? Hubungi kami melalui email
            di bengkelku@gmail.com
          </p>
        </div>

        {/* Accordion */}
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
                <ChevronDown
                  size={18}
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
