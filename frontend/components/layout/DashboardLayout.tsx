
"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import AuthGuard from "@/components/auth/AuthGuard";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-[#080b14] text-[#eef2ff]">
        {/* Desktop Sidebar */}
        <div className="hidden shrink-0 lg:block">
          <Sidebar />
        </div>

        {/* Mobile Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <div className="absolute inset-y-0 left-0 flex animate-in slide-in-from-left duration-300">
              <Sidebar onNavigate={() => setMobileMenuOpen(false)} />

              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute right-[-44px] top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111827] text-white"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            onMenuClick={() => setMobileMenuOpen(true)}
          />

          <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>

          <footer className="border-t border-white/[0.07] px-5 py-5 text-center text-xs text-slate-500 sm:px-8">
            &copy; 2026 SUNDEVO. All rights reserved.
          </footer>
        </div>
      </div>
    </AuthGuard>
  );
}
