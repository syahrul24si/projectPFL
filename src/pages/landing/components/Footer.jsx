import { Link } from "react-router-dom";
import { Wrench, Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { label: "Beranda",  href: "#hero" },
  { label: "Tentang",  href: "#about" },
  { label: "Fitur",    href: "#features" },
  { label: "Manfaat",  href: "#benefits" },
];

const appLinks = [
  { label: "Masuk",         to: "/login" },
  { label: "Daftar",        to: "/register" },
  { label: "Lupa Password", to: "/forgot" },
];

export default function Footer() {
  function scrollTo(href) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">

        <div className="grid md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <Wrench size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-black text-white">
                Bengkel<span className="text-blue-400">Ku</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Platform manajemen bengkel digital yang membantu bisnis kamu
              tumbuh lebih cepat dan terorganisir.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-sm hover:text-white transition"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Aplikasi */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Aplikasi</h4>
            <ul className="space-y-2.5">
              {appLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm">
                <Mail size={14} className="text-blue-400 flex-shrink-0" />
                bengkelku@gmail.com
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                +62 812-3456-7890
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
                Pekanbaru, Riau, Indonesia
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BengkelKu. Dibuat untuk tugas kuliah Framework Mobile/Web.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-slate-500">Sistem berjalan normal</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
