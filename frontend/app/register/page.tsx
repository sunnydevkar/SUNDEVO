
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import BrandLogo from "@/components/brand/BrandLogo";
import {
  ShieldCheck,
  ArrowRight,
  UserRound,
  Mail,
  LockKeyhole,
  Building2,
  Phone,
  Users,
  Zap,
} from "lucide-react";
import { registerUser } from "../../lib/api";

type RegisterFormData = {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  department: string;
  phone: string;
  gender: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<RegisterFormData>({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    department: "",
    phone: "",
    gender: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await registerUser(formData);

      setSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080e19] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-300";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b14] px-5 py-10 text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      {/* Back to home */}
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
            GET STARTED WITH SUNDEVO
          </div>

          <h1 className="max-w-xl text-6xl font-bold leading-[1.15] tracking-tight">
            Build your
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              smarter workspace.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">
            Bring your team together, simplify workflow requests
            and manage every approval from one connected workspace.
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
                  <p className="text-sm font-semibold">Your Workspace</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Everything connected
                  </p>
                </div>
              </div>

              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                { value: "Create", label: "Workflows" },
                { value: "Manage", label: "Requests" },
                { value: "Monitor", label: "Analytics" },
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

        {/* Registration form */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto w-full max-w-md pt-10 sm:pt-0"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101725]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-8">

            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-[70px]" />

            <div className="relative">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.12)]">
                <BrandLogo iconOnly />
              </div>

              <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                CREATE ACCOUNT
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Get started
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Create your SUNDEVO account and get your workspace ready.
              </p>

              <form
                onSubmit={handleSubmit}
                autoComplete="off"
                className="mt-8 space-y-5"
              >
                {/* Username */}
                <div>
                  <label className={labelClass}>Username</label>
                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <input
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      autoComplete="off"
                      placeholder="Enter username"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className={labelClass}>Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="off"
                      placeholder="Enter email address"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Names */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Last Name</label>
                    <input
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className={labelClass}>Password</label>
                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                      className={inputClass}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Use at least 8 characters.
                  </p>
                </div>

                {/* Department */}
                <div>
                  <label className={labelClass}>
                    Department <span className="text-slate-500">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <input
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      placeholder="Enter department"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>
                    Phone <span className="text-slate-500">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className={labelClass}>
                    Gender <span className="text-slate-500">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Prefer not to specify</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="PREFER_NOT_TO_SAY">
                        Prefer not to say
                      </option>
                    </select>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="whitespace-pre-line rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

                {/* Success */}
                {success && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                  >
                    {success}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-4 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(37,99,235,0.35)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    "Creating Account..."
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-slate-600">
                  ALREADY REGISTERED?
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <p className="text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-400 transition hover:text-cyan-300"
                >
                  Sign in
                </Link>
              </p>

              <p className="mt-8 text-center text-xs text-slate-600">
                SUNDEVO Workflow Management System
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-600">
            Â© 2026 SUNDEVO. All rights reserved.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
