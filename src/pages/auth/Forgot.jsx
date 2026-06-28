import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, Send } from "lucide-react";

export default function Forgot() {
  const [email,      setEmail]      = useState("");
  const [submitted,  setSubmitted]  = useState(false);
  const [loading,    setLoading]    = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulasi kirim — hubungkan ke supabase.auth.resetPasswordForEmail() jika perlu
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 800);
  }

  if (submitted) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <Send className="text-blue-600" size={28} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Email terkirim!</h2>
        <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
          Kami telah mengirim link reset password ke{" "}
          <span className="font-semibold text-slate-700">{email}</span>.
          Periksa inbox kamu.
        </p>
        <Link
          to="/login"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={15} /> Kembali ke halaman login
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
          <Mail className="text-blue-600" size={26} />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Lupa password?</h2>
        <p className="text-slate-500 text-sm mt-2 leading-relaxed">
          Masukkan email kamu dan kami akan mengirimkan link untuk mereset password.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
            Alamat Email
          </label>
          <div className="relative">
            <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm
                text-slate-800 placeholder:text-slate-400 outline-none
                focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !email}
          className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] transition-all
            rounded-xl py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Mengirim...
            </span>
          ) : "Kirim Link Reset"}
        </button>
      </form>

      {/* Back */}
      <Link
        to="/login"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft size={15} />
        Kembali ke halaman login
      </Link>
    </div>
  );
}
