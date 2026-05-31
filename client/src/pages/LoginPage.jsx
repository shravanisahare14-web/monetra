import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function LoginPage() {

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0B0F0C] text-white flex items-center justify-center px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-[#B6FF5C]/10 blur-3xl rounded-full" />

      <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-[#B6FF5C]/5 blur-3xl rounded-full" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-[520px] bg-[#111411] border border-[#222722] rounded-[32px] p-8 shadow-[0_0_60px_rgba(182,255,92,0.05)]">

        {/* Top */}
        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-[#B6FF5C] flex items-center justify-center text-black text-2xl font-bold">
            M
          </div>

          <div>

            <h1 className="text-3xl font-semibold">
              Welcome Back
            </h1>

            <p className="text-[#8B9385] mt-1">
              Login to access Monetra Dashboard
            </p>

          </div>

        </div>

        {/* Demo Notice */}
        <div className="mt-8 bg-[#181D18] border border-[#222722] rounded-2xl p-5 flex items-start gap-4">

          <div className="w-12 h-12 rounded-xl bg-[#B6FF5C]/10 flex items-center justify-center text-[#B6FF5C] flex-shrink-0">

            <ShieldCheck size={24} />

          </div>

          <div>

            <h2 className="font-semibold">
              Demo Access
            </h2>

            <p className="text-[#8B9385] text-sm mt-2 leading-6">

              This project uses a simulated login
              flow for portfolio demonstration purposes.

            </p>

          </div>

        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="mt-8 flex flex-col gap-5"
        >

          {/* Email */}
          <div>

            <label className="text-sm text-[#8B9385]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="demo@monetra.com"
              className="w-full mt-3 bg-[#181D18] border border-[#222722] rounded-2xl px-5 py-4 outline-none focus:border-[#B6FF5C]"
            />

          </div>

          {/* Password */}
          <div>

            <label className="text-sm text-[#8B9385]">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-3 bg-[#181D18] border border-[#222722] rounded-2xl px-5 py-4 outline-none focus:border-[#B6FF5C]"
            />

          </div>

          {/* Login Button */}
          <button className="bg-[#B6FF5C] text-black py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition mt-3">

            Launch Dashboard

            <ArrowRight size={18} />

          </button>

        </form>

        {/* Bottom */}
        <div className="mt-8 text-center">

          <Link
            to="/"
            className="text-[#8B9385] hover:text-[#B6FF5C] transition"
          >
            ← Back to Landing Page
          </Link>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;