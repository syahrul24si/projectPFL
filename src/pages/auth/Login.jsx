import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";

import AuthInput        from "../../components/AuthInput";
import PasswordInput    from "../../components/PasswordInput";
import SocialLoginButton from "../../components/SocialLoginButton";
import { supabase }     from "../../lib/supabase";

// SVG icon Google & Apple inline agar tidak perlu library tambahan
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

export default function Login() {
  const navigate = useNavigate();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.session) {
      setErrorMsg("Email atau password salah. Periksa kembali kredensial kamu.");
      setLoading(false);
      return;
    }

    // Cek role langsung setelah login
    const { data: profileData } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.session.user.id)
      .maybeSingle();

    setLoading(false);

    if (profileData?.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/member");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900">Selamat datang 👋</h2>
        <p className="text-slate-500 text-sm mt-2">
          Masuk ke akun BengkelKu kamu untuk melanjutkan.
        </p>
      </div>

      {/* Error */}
      {errorMsg && (
        <div className="mb-5 flex items-start gap-3 bg-red-50 text-red-700 text-sm px-4 py-3.5 rounded-xl border border-red-200">
          <span className="mt-0.5">⚠</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Form */}
      <form className="space-y-4" onSubmit={handleLogin}>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Email</label>
          <AuthInput
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Password</label>
            <Link to="/forgot" className="text-xs text-blue-600 font-semibold hover:underline">
              Lupa password?
            </Link>
          </div>
          <PasswordInput
            placeholder="Masukkan password kamu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <label className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer select-none">
          <input type="checkbox" className="w-4 h-4 accent-blue-600 rounded" />
          Ingat saya selama 30 hari
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] transition-all
            rounded-xl py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200
            disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Memproses...
            </span>
          ) : "Masuk ke Akun"}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 my-6">
        <div className="h-px bg-slate-200 flex-1" />
        <span className="text-xs text-slate-400 font-medium">atau lanjutkan dengan</span>
        <div className="h-px bg-slate-200 flex-1" />
      </div>

      {/* Social */}
      <div className="grid grid-cols-2 gap-3">
        <SocialLoginButton icon={<GoogleIcon />}>Google</SocialLoginButton>
        <SocialLoginButton icon={<AppleIcon />}>Apple</SocialLoginButton>
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-slate-500 mt-8">
        Belum punya akun?{" "}
        <Link to="/register" className="text-blue-600 font-bold hover:underline">
          Daftar sekarang
        </Link>
      </p>
    </div>
  );
}
