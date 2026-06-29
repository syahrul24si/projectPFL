import { Link } from "react-router-dom";
import { Wrench, Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Beranda",  href: "#hero" },
  { label: "Layanan",  href: "#services" },
  { label: "Tentang",  href: "#about" },
  { label: "Manfaat",  href: "#benefits" },
  { label: "Ulasan",   href: "#feedback" },
];

const services = [
  "Ganti Oli",
  "Servis Mesin",
  "Tune Up",
  "Spooring",
  "Ganti Aki",
  "Servis Rem",
];

const memberLinks = [
  { label: "Daftar Member",      to: "/register" },
  { label: "Login Member",       to: "/login" },
  { label: "Dashboard Member",   to: "/member" },
  { label: "Riwayat Pesanan",    to: "/member/orders" },
  { label: "Beri Feedback",      to: "/member/feedback" },
];

export default function Footer() {
  function scrollTo(href) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="bg-slate-900 text-slate-400">

      {/* Banner atas footer */}
      <div className="bg-blue-600 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-black text-lg">Servis kendaraanmu sekarang di BengkelKu.</p>
            <p className="text-blue-200 text-sm">Daftar member gratis & dapat diskon servis hingga 20%.</p>
          </div>
          <Link to="/register"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black px-6 py-3 rounded-xl transition text-sm shadow-lg">
            Daftar Member <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Wrench size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black text-white">
                Bengkel<span className="text-blue-400">Ku</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-5 max-w-xs">
              Bengkel kendaraan terpercaya di Pekanbaru sejak 2014.
              Mekanik berpengalaman, harga transparan, garansi pengerjaan.
            </p>

            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
                Jl. Soekarno-Hatta No. 45, Pekanbaru, Riau
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                +62 812-3456-7890
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail size={14} className="text-blue-400 flex-shrink-0" />
                bengkelku@gmail.com
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <span>
                  Sen–Jum: 08.00–17.00 WIB<br />
                  Sabtu: 08.00–15.00 WIB
                </span>
              </li>
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Navigasi</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <button onClick={() => scrollTo(l.href)} className="text-sm hover:text-white transition">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Layanan Servis</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Member */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Area Member</h4>
            <ul className="space-y-2">
              {memberLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm hover:text-white transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BengkelKu, Pekanbaru — Dibuat untuk tugas kuliah Framework Mobile/Web, Semester 4.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-slate-500">Bengkel buka hari ini</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
