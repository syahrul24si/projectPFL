import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthInput from "../../components/AuthInput";
import PasswordInput from "../../components/PasswordInput";
import SocialLoginButton from "../../components/SocialLoginButton";

import { supabase } from "../../lib/supabase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);


  const handleLogin = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setLoading(true);

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();


    if (error || !data) {
      setErrorMsg("Email atau password salah");
      setLoading(false);
      return;
    }


    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );


    setLoading(false);

    navigate("/");
  };


  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl px-8 py-9">

      <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
        Login to your account
      </h2>


      {errorMsg && (
        <div className="mb-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">
          {errorMsg}
        </div>
      )}


      <form 
        className="space-y-4"
        onSubmit={handleLogin}
      >

        <AuthInput
          type="text"
          placeholder="Email / Username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />


        <PasswordInput
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />


        <div className="flex items-center justify-between text-xs">

          <label className="flex items-center gap-2 text-gray-600">
            <input 
              type="checkbox" 
              className="accent-lime-400" 
            />
            Remember me
          </label>


          <Link 
            to="/forgot"
            className="text-lime-600 font-semibold"
          >
            Forgot Password?
          </Link>

        </div>


        <button
          type="submit"
          disabled={loading}
          className="w-full bg-lime-300 hover:bg-lime-400 transition rounded-lg py-3 text-sm font-bold text-black disabled:opacity-60"
        >

          {loading 
            ? "Loading..." 
            : "Sign in with email"
          }

        </button>

      </form>


      <div className="flex items-center gap-3 my-6">

        <div className="h-px bg-gray-200 flex-1"></div>

        <span className="text-xs text-gray-400">
          Or login with
        </span>

        <div className="h-px bg-gray-200 flex-1"></div>

      </div>


      <div className="grid grid-cols-2 gap-4">

        <SocialLoginButton>
          Google
        </SocialLoginButton>

        <SocialLoginButton>
          Apple
        </SocialLoginButton>

      </div>


      <p className="text-center text-xs text-gray-500 mt-7">

        Don&apos;t have an account?{" "}

        <Link 
          to="/register" 
          className="text-lime-600 font-bold"
        >
          Get Started
        </Link>

      </p>

    </div>
  );
}