
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import BrandLogo from "@/components/brand/BrandLogo";
import {
  ArrowRight,
  Workflow,
  ShieldCheck,
  BarChart3,
  Zap,
  CheckCircle2,
  Clock3,
  Layers3,
} from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Create and manage structured workflows with a centralized workspace.",
    color: "text-cyan-400",
    glow: "bg-cyan-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Keep approvals and operations organized with employee, manager and admin roles.",
    color: "text-violet-400",
    glow: "bg-violet-500/10",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Track requests, approvals and workflow performance from one dashboard.",
    color: "text-blue-400",
    glow: "bg-blue-500/10",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      {/* Navbar */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center">
          <BrandLogo showTagline />
        </Link>

        <nav className="hidden items-center gap-9 text-sm text-slate-400 md:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:text-white sm:block"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-blue-400/30 bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.25)] transition hover:bg-blue-400"
          >
            Get Started <ArrowRight className="ml-1 inline h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section
        id="about"
        className="relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium tracking-wide text-blue-300">
            <Zap className="h-3.5 w-3.5" />
            SMART WORKFLOW MANAGEMENT
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Work smarter.
            <br />
            Manage better.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Move faster.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            A centralized workflow management platform to organize requests,
            simplify approvals and gain complete visibility into your team&apos;s
            operations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="group rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-4 text-sm font-semibold shadow-[0_10px_40px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:shadow-[0_15px_45px_rgba(37,99,235,0.4)]"
            >
              Start Managing
              <ArrowRight className="ml-2 inline h-4 w-4 transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-slate-200 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              Explore Workspace
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-7 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Organized workflows
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Secure access
            </span>
          </div>
        </motion.div>

        {/* Dashboard visual */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotateY: -12, rotateX: 7 }}
          animate={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          whileHover={{ rotateY: 3, rotateX: -2, scale: 1.015 }}
          style={{ transformPerspective: 1200 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-8 rounded-[40px] bg-blue-500/10 blur-[70px]" />

          <div className="relative rounded-3xl border border-white/10 bg-[#101725]/90 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs text-slate-500">WORKSPACE / OVERVIEW</p>
                <h3 className="mt-1 text-lg font-semibold">Dashboard</h3>
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { label: "Total Requests", value: "128", color: "text-blue-400" },
                { label: "Approved", value: "96", color: "text-emerald-400" },
                { label: "Pending", value: "18", color: "text-amber-400" },
                { label: "Workflows", value: "12", color: "text-violet-400" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.12 }}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 transition hover:border-blue-400/30 hover:bg-white/[0.06]"
                >
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Recent Activity</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Workflow request overview
                  </p>
                </div>
                <Layers3 className="h-5 w-5 text-blue-400" />
              </div>

              {[
                { name: "Laptop Approval", status: "Approved", color: "bg-emerald-400" },
                { name: "Software Access", status: "Pending", color: "bg-amber-400" },
                { name: "Resource Request", status: "Approved", color: "bg-emerald-400" },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.15 }}
                  className="flex items-center justify-between border-t border-white/[0.06] py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.7)]" />
                    <span className="text-xs text-slate-300">{item.name}</span>
                  </div>
                  <span className="flex items-center gap-2 text-xs text-slate-400">
                    <span className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
                    {item.status}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <Clock3 className="h-3.5 w-3.5" />
                Workflow overview
              </span>
              <span className="text-cyan-400">System preview</span>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-5 top-16 hidden rounded-2xl border border-cyan-400/20 bg-[#111d2c]/95 p-4 shadow-2xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-400/10 p-2">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs font-semibold">Secure Workspace</p>
                <p className="mt-1 text-[10px] text-slate-500">Access protected</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 border-t border-white/[0.06] bg-white/[0.015] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-blue-400">
              BUILT FOR PRODUCTIVITY
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Everything in one
              <span className="text-blue-400"> workspace.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
              Bring your team&apos;s workflow operations together with a simpler,
              more transparent management experience.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                  className="group rounded-3xl border border-white/[0.08] bg-[#101725]/70 p-8 backdrop-blur-xl transition hover:border-blue-400/25 hover:shadow-[0_20px_60px_rgba(37,99,235,0.08)]"
                >
                  <div className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.glow}`}>
                    <Icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                  <div className="mt-7 flex items-center gap-2 text-xs font-medium text-blue-400 opacity-0 transition group-hover:opacity-100">
                    Explore feature <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-24 lg:px-10">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-blue-400/20 bg-gradient-to-br from-blue-600/20 via-[#111a2d] to-violet-600/15 px-7 py-16 text-center sm:px-14">
          <div className="pointer-events-none absolute left-1/2 top-0 h-52 w-96 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Take control of your
              <span className="text-blue-400"> workflows.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Bring clarity to requests, approvals and everyday operations with
              SUNDEVO.
            </p>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center rounded-xl bg-blue-500 px-7 py-4 text-sm font-semibold shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-blue-400"
            >
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Workflow className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-slate-300">SUNDEVO</span>
          </div>
          <p>&copy; 2026 SUNDEVO. All rights reserved.</p>
          <Link href="/login" className="transition hover:text-white">
            Sign in to your workspace
          </Link>
        </div>
      </footer>
    </main>
  );
}
