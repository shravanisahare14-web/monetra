import { Link } from "react-router-dom";

import {
  ArrowRight,
  BarChart3,
  Wallet,
  ScanLine,
} from "lucide-react";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0F0C] text-white overflow-hidden">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1A1F1A]">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-xl bg-[#B6FF5C] flex items-center justify-center text-black font-bold">
            M
          </div>

          <h1 className="text-xl font-semibold">
            Monetra
          </h1>

        </div>

        {/* Button */}
        <Link
          to="/login"
          className="bg-[#B6FF5C] text-black px-5 py-3 rounded-2xl font-semibold hover:opacity-90 transition"
        >
          Launch Demo
        </Link>

      </nav>

      {/* Hero */}
      <section className="max-w-[1500px] mx-auto px-8 py-20">

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <div className="inline-flex items-center gap-2 bg-[#111411] border border-[#222722] rounded-full px-4 py-2 text-sm text-[#B6FF5C]">

              <span className="w-2 h-2 rounded-full bg-[#B6FF5C]" />

              AI Powered Expense Intelligence

            </div>

            <h1 className="text-[72px] leading-[82px] font-bold mt-8">

              Track Every
              <br />

              <span className="text-[#B6FF5C]">
                Rupee Smarter
              </span>

            </h1>

            <p className="text-[#8B9385] text-lg mt-8 leading-8 max-w-[650px]">

              Monetra helps you manage transactions,
              analyze spending, import bank statements,
              and monitor budgets with a premium
              next-generation financial dashboard.

            </p>

            {/* Buttons */}
            <div className="flex items-center gap-5 mt-10">

              <Link
                to="/login"
                className="bg-[#B6FF5C] text-black px-7 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:opacity-90 transition"
              >

                Launch Dashboard

                <ArrowRight size={18} />

              </Link>

              <button className="bg-[#111411] border border-[#222722] px-7 py-4 rounded-2xl font-semibold hover:border-[#B6FF5C]/50 transition">

                View Analytics

              </button>

            </div>

            {/* Stats */}
            <div className="flex items-center gap-10 mt-14">

              <div>

                <h2 className="text-4xl font-bold">
                  ₹2.5L+
                </h2>

                <p className="text-[#8B9385] mt-2">
                  Transactions Tracked
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold">
                  98%
                </h2>

                <p className="text-[#8B9385] mt-2">
                  Budget Accuracy
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold">
                  12+
                </h2>

                <p className="text-[#8B9385] mt-2">
                  Financial Insights
                </p>

              </div>

            </div>

          </div>

          {/* Right Dashboard Preview */}
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 bg-[#B6FF5C]/10 blur-3xl rounded-full" />

            {/* Preview Card */}
            <div className="relative bg-[#111411] border border-[#222722] rounded-[32px] p-6 shadow-[0_0_60px_rgba(182,255,92,0.08)]">

              {/* Top */}
              <div className="flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-semibold">
                    Dashboard Preview
                  </h2>

                  <p className="text-[#8B9385] text-sm mt-1">
                    Financial overview
                  </p>

                </div>

                <div className="bg-[#B6FF5C] text-black px-4 py-2 rounded-xl text-sm font-semibold">
                  Live
                </div>

              </div>

              {/* Fake Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">

                {[
                  "Balance",
                  "Income",
                  "Expenses",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#181D18] border border-[#222722] rounded-2xl p-4"
                  >

                    <p className="text-[#8B9385] text-sm">
                      {item}
                    </p>

                    <h3 className="text-2xl font-bold mt-3">
                      ₹21K
                    </h3>

                  </div>
                ))}

              </div>

              {/* Fake Chart */}
              <div className="bg-[#181D18] border border-[#222722] rounded-2xl h-[240px] mt-6 p-5 flex items-end gap-4">

                {[70, 45, 90, 60, 80, 55].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-[#B6FF5C] rounded-t-xl"
                      style={{
                        height: `${height}%`,
                      }}
                    />
                  )
                )}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}
      <section className="max-w-[1500px] mx-auto px-8 pb-24">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card */}
          <div className="bg-[#111411] border border-[#222722] rounded-[28px] p-8">

            <div className="w-14 h-14 rounded-2xl bg-[#B6FF5C]/10 flex items-center justify-center text-[#B6FF5C]">

              <Wallet size={28} />

            </div>

            <h2 className="text-2xl font-semibold mt-6">
              Expense Tracking
            </h2>

            <p className="text-[#8B9385] mt-4 leading-7">
              Monitor transactions, budgets, and
              spending patterns in real time.
            </p>

          </div>

          {/* Card */}
          <div className="bg-[#111411] border border-[#222722] rounded-[28px] p-8">

            <div className="w-14 h-14 rounded-2xl bg-[#B6FF5C]/10 flex items-center justify-center text-[#B6FF5C]">

              <BarChart3 size={28} />

            </div>

            <h2 className="text-2xl font-semibold mt-6">
              Smart Analytics
            </h2>

            <p className="text-[#8B9385] mt-4 leading-7">
              Visualize spending trends with premium
              interactive financial insights.
            </p>

          </div>

          {/* Card */}
          <div className="bg-[#111411] border border-[#222722] rounded-[28px] p-8">

            <div className="w-14 h-14 rounded-2xl bg-[#B6FF5C]/10 flex items-center justify-center text-[#B6FF5C]">

              <ScanLine size={28} />

            </div>

            <h2 className="text-2xl font-semibold mt-6">
              OCR Receipt Scan
            </h2>

            <p className="text-[#8B9385] mt-4 leading-7">
              Upload receipts and simulate smart
              extraction of transaction details.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default LandingPage;