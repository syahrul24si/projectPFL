import { Link } from "react-router-dom";
import { Wrench, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Beranda",    href: "#hero" },
  { label: "Tentang",    href: "#about" },
  { label: "Statistik",  href: "#statistics" },
  { label: "Fitur",      href: "#features" },
  { label: "Manfaat",    href: "#benefits" },
  { label: "Testimoni",  href: "#testimonial" },
  { label: "Alur",       href: "#workflow" },
  { label: "FAQ",        href: "#faq" },
];

const appLinks = [
  { label: "Masuk sebagai Admin",  to: "/login" },
  { label: "Daftar Member Baru",   to: "/register" },
  { label: "Lupa Password",        to: "/forgot" },
  { label: "Dashboard Admin",      to: "/dashboard" },
  { label: "Dashboard Member",     to: "/member" },
];

const features = [
  "Customer Management",
  "Transaction Management",
  "Mechanic Management",
  "Sparepart Management",
  "Loyalty System (Poin & Tier)",
  "Dashboard Analitik",
];

export default function Footer() {
  function scrollTo(href) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="bg-slate-900 text-slate-400">

      {/* CTA mini di atas footer */}
      <div className="bg-blue-600 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-black text-lg">Siap memulai? Daftar gratis sekarang.</p>
            <p className="text-blue-200 text-sm">Tidak perlu kartu kredit. Langsung bisa digunakan.</p>
          </div>
          <Link to="/register"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black px-6 py-3 rounded-xl transition text-sm shadow-lg">
            Daftar Gratis <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">

          {/* Brand — span 2 kolom */}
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
              Platform manajemen bengkel digital yang membantu pemilik bengkel
              mengelola operasional bisnis secara lebih efisien dan terstruktur.
            </p>

            {/* Kontak */}
            <ul className="space-y-2.5">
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

          {/* Navigasi */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Navigasi</h4>
            <ul className="space-y-2">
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

          {/* Fitur */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Fitur Aplikasi</h4>
            <ul className="space-y-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Akun */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Akses Aplikasi</h4>
            <ul className="space-y-2">
              {appLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Tech stack badge */}
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-2">Dibangun dengan</p>
              <div className="flex flex-wrap gap-2">
                {["React JS", "Tailwind CSS", "Supabase"].map((tech) => (
                  <span key={tech}
                    className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BengkelKu — Dibuat untuk tugas kuliah Framework Mobile/Web, Semester 4.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-slate-500">Sistem berjalan normal</span>
            </div>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-500">v3.0.0</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
