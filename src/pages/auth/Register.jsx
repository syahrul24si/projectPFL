import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import { supabase } from "../../lib/supabase";
import PasswordInput from "../../components/PasswordInput";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 814 1000" fill="currentColor">
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.6-165.8-127.3C46 447.6 0 324.7 0 207.6 0 69.7 90.5 0 179.4 0c55.1 0 101.8 35.1 136.4 35.1 33.2 0 85.5-37 149.5-37 24.1 0 108.2 2 162.6 71.3zm-84.7-98.9c28.9-33.2 50-79.4 50-125.6 0-6.4-.6-12.8-1.9-19.2-47.5 1.9-104.1 31.3-138.6 69.9-25.7 28.2-51.2 74.5-51.2 121.4 0 7 1.3 13.9 1.9 16.2 3.2.6 8.3 1.3 13.5 1.3 43 0 97.1-28.6 126.3-64z"/>
  </svg>
);

export default function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [agree,     setAgree]     = useState(false);

  const [loading,    setLoading]    = useState(false);
  const [errorMsg,   setErrorMsg]   = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!firstName || !lastName || !email || !password) {
      setErrorMsg("Semua field wajib diisi.");
      return;
    }
    if (!agree) {
      setErrorMsg("Kamu harus menyetujui syarat dan ketentuan.");
      return;
    }

    setLoading(true);
    const fullName = `${firstName} ${lastName}`.trim();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (error) {
      setErrorMsg(error.message.includes("already registered")
        ? "Email ini sudah terdaftar. Coba login."
        : "Gagal membuat akun: " + error.message);
      setLoading(false);
      return;
    }

    setSuccessMsg("Akun berhasil dibuat! Mengalihkan ke halaman login...");
    setLoading(false);
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-7">
        <h2 className="text-3xl font-black text-slate-900">Buat akun baru ✨</h2>
        <p className="text-slate-500 text-sm mt-2">
          Bergabung dan nikmati kemudahan manajemen bengkel.
        </p>
      </div>

      {/* Alert */}
      {errorMsg && (
        <div className="mb-5 flex items-start gap-3 bg-red-50 text-red-700 text-sm px-4 py-3.5 rounded-xl border border-red-200">
          <span className="mt-0.5 flex-shrink-0">⚠</span>
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="mb-5 flex items-start gap-3 bg-green-50 text-green-700 text-sm px-4 py-3.5 rounded-xl border border-green-200">
          <span className="mt-0.5 flex-shrink-0">✓</span>
          <span>{successMsg}</span>
        </div>
      )}

      {/* Form */}
      <form className="space-y-4" onSubmit={handleRegister}>
        {/* Nama */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Nama Lengkap</label>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Nama depan"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm
                  text-slate-800 placeholder:text-slate-400 outline-none
                  focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
            <input
              type="text"
              placeholder="Nama belakang"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                text-slate-800 placeholder:text-slate-400 outline-none
                focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Email</label>
          <div className="relative">
            <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm
                text-slate-800 placeholder:text-slate-400 outline-none
                focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Password</label>
          <PasswordInput
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Terms */}
        <label className="flex items-start gap-2.5 text-sm text-slate-600 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-blue-600 flex-shrink-0"
          />
          <span>
            Saya setuju dengan{" "}
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              Syarat & Ketentuan
            </a>{" "}
            dan{" "}
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              Kebijakan Privasi
            </a>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] transition-all
            rounded-xl py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Membuat akun...
            </span>
          ) : "Buat Akun Sekarang"}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 my-5">
        <div className="h-px bg-slate-200 flex-1" />
        <span className="text-xs text-slate-400 font-medium">atau daftar dengan</span>
        <div className="h-px bg-slate-200 flex-1" />
      </div>

      {/* Social */}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white
          hover:bg-slate-50 hover:border-slate-300 transition-all rounded-xl py-3 text-sm font-semibold text-slate-700 shadow-sm">
          <GoogleIcon /> Google
        </button>
        <button type="button" className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white
          hover:bg-slate-50 hover:border-slate-300 transition-all rounded-xl py-3 text-sm font-semibold text-slate-700 shadow-sm">
          <AppleIcon /> Apple
        </button>
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-slate-500 mt-7">
        Sudah punya akun?{" "}
        <Link to="/login" className="text-blue-600 font-bold hover:underline">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
