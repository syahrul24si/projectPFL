import { Link } from "react-router-dom";

// Import Komponen Reusable yang Baru Kita Buat
import AuthInput from "../../components/AuthInput";
import PasswordInput from "../../components/PasswordInput";
import SocialLoginButton from "../../components/SocialLoginButton";

export default function Login() {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl px-8 py-9">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
        Login to your account
      </h2>

      <form className="space-y-4">
        {/* Menggunakan Komponen AuthInput */}
        <AuthInput type="email" placeholder="Email" />

        {/* Menggunakan Komponen PasswordInput */}
        <PasswordInput placeholder="Password" />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="accent-lime-400" />
            Remember me
          </label>

          <a href="#" className="text-lime-600 font-semibold">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black"
        >
          Sign in with email
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px bg-gray-200 flex-1"></div>
        <span className="text-xs text-gray-400">Or login with</span>
        <div className="h-px bg-gray-200 flex-1"></div>
      </div>

      {/* Menggunakan Komponen SocialLoginButton */}
      <div className="grid grid-cols-2 gap-4">
        <SocialLoginButton>Google</SocialLoginButton>
        <SocialLoginButton>Apple</SocialLoginButton>
      </div>

      <p className="text-center text-xs text-gray-500 mt-7">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="text-lime-600 font-bold">
          Get Started
        </Link>
      </p>
    </div>
  );
}