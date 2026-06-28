import { useState } from "react";
import { Link } from "react-router-dom";
import { Wrench, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beranda",   href: "#hero" },
  { label: "Tentang",   href: "#about" },
  { label: "Fitur",     href: "#features" },
  { label: "Manfaat",   href: "#benefits" },
  { label: "Alur",      href: "#workflow" },
  { label: "Testimoni", href: "#testimonial" },
  { label: "FAQ",       href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function scrollTo(href) {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <Wrench size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black text-slate-900">
            Bengkel<span className="text-blue-600">Ku</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition px-4 py-2"
          >
            Masuk
          </Link>
          <Link
            to="/register"
            className="text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition shadow-sm shadow-blue-200"
          >
            Daftar Gratis
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} className="text-slate-700" /> : <Menu size={22} className="text-slate-700" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left text-sm font-semibold text-slate-600 hover:text-blue-600 py-2 transition"
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
            <Link to="/login"    className="text-center text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl py-2.5 hover:bg-slate-50">Masuk</Link>
            <Link to="/register" className="text-center text-sm font-bold bg-blue-600 text-white rounded-xl py-2.5 hover:bg-blue-700">Daftar Gratis</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
