import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EyeOff } from "lucide-react";
import { supabase } from "../../lib/supabase";

export default function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");

  const [loading,    setLoading]    = useState(false);
  const [errorMsg,   setErrorMsg]   = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    if (!firstName || !lastName || !email || !password) {
      setErrorMsg("Semua field wajib diisi");
      setLoading(false);
      return;
    }

    const fullName = `${firstName} ${lastName}`.trim();

    // Daftar via Supabase Auth — trigger database akan auto-create profil
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (error) {
      if (error.message.includes("already registered")) {
        setErrorMsg("Email sudah terdaftar");
      } else {
        setErrorMsg("Gagal membuat akun: " + error.message);
      }
      setLoading(false);
      return;
    }

    setSuccessMsg("Akun berhasil dibuat, silakan login");
    setLoading(false);

    setTimeout(() => navigate("/login"), 1200);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl px-8 py-9">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
        Create your ID
      </h2>

      {errorMsg && (
        <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="mb-4 bg-green-50 text-green-600 text-sm px-4 py-3 rounded-lg">
          {successMsg}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleRegister}>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
          />
          <input
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
          />
        </div>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-300"
        />

        <div className="relative">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 pr-10 text-sm outline-none focus:ring-2 focus:ring-lime-300"
          />
          <EyeOff
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>

        <label className="flex items-start gap-2 text-xs text-gray-600">
          <input type="checkbox" className="mt-0.5 accent-lime-400" />
          <span>
            By proceeding, you agree to the{" "}
            <a href="#" className="text-lime-600 font-semibold">
              Terms and Conditions
            </a>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black disabled:opacity-60"
        >
          {loading ? "Loading..." : "Sign up with email"}
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px bg-gray-200 flex-1"></div>
        <span className="text-xs text-gray-400">Or signup with</span>
        <div className="h-px bg-gray-200 flex-1"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="border border-gray-200 rounded-lg py-3 text-sm font-medium flex items-center justify-center gap-2">
          Google
        </button>
        <button className="border border-gray-200 rounded-lg py-3 text-sm font-medium flex items-center justify-center gap-2">
          Apple
        </button>
      </div>

      <p className="text-center text-xs text-gray-500 mt-7">
        Already have an account?{" "}
        <Link to="/login" className="text-lime-600 font-bold">
          Login Now
        </Link>
      </p>
    </div>
  );
}
