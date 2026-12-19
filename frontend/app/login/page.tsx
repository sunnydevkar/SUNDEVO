
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import BrandLogo from "@/components/brand/BrandLogo";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  LockKeyhole,
  UserRound,
  Zap,
} from "lucide-react";
import { loginUser } from "../../lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(username, password);

      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b14] px-5 py-10 text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      {/* Back to home - SUNDEVO Branding */}
      <Link
        href="/"
        className="absolute left-6 top-6 z-20 flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
      >
        <BrandLogo showTagline />
      </Link>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Left section */}
        <motion.section
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden lg:block"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-300">
            <Zap className="h-4 w-4" />
            YOUR WORKSPACE, CONNECTED
          </div>

          <h1 className="max-w-xl text-6xl font-bold leading-[1.15] tracking-tight">
            Welcome back.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Let&apos;s get things moving.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">
            Access your workspace, manage workflow requests and stay on top
            of every approval with SUNDEVO.
          </p>

          {/* Visual card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mt-12 max-w-md rounded-3xl border border-white/10 bg-[#111827]/80 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/15 p-3">
                  <ShieldCheck className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Secure Workspace</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Protected access
                  </p>
                </div>
              </div>
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                { value: "Manage", label: "Workflows" },
                { value: "Review", label: "Requests" },
                { value: "Track", label: "Analytics" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-3"
                >
                  <p className="text-sm font-semibold text-blue-300">
                    {item.value}
                  </p>
                  <p className="mt-2 text-[10px] text-slate-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Login form */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto w-full max-w-md pt-10 sm:pt-0"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101725]/90 p-7 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-10">

            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-[70px]" />

            <div className="relative">

              {/* SUNDEVO Logo - Same as Dashboard */}
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.12)]">
                <BrandLogo iconOnly />
              </div>

              <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                ACCOUNT ACCESS
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Sign in
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Welcome back! Enter your credentials to access your workspace.
              </p>

              <form
                onSubmit={handleLogin}
                autoComplete="off"
                className="mt-9 space-y-6"
              >
                {/* Username */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Username
                  </label>

                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                    <input
                      type="text"
                      name="flowpilot_username"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter your username"
                      className="w-full rounded-xl border border-white/10 bg-[#080e19] py-4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="flowpilot_password"
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-white/10 bg-[#080e19] py-4 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-4 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(37,99,235,0.35)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-slate-600">
                  NEW TO SUNDEVO?
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <p className="text-center text-sm text-slate-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-blue-400 transition hover:text-cyan-300"
                >
                  Create account
                </Link>
              </p>

              <p className="mt-8 text-center text-xs text-slate-600">
                SUNDEVO
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-600">
            © 2026 SUNDEVO. All rights reserved.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
