
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Workflow,
  ClipboardList,
  CheckCircle2,
  ChartNoAxesCombined,
  Settings,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    section: "WORKSPACE",
    items: [
      { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { name: "Workflows", href: "/workflows", icon: Workflow },
      { name: "My Requests", href: "/requests", icon: ClipboardList },
      { name: "Approvals", href: "/approvals", icon: CheckCircle2 },
    ],
  },
  {
    section: "MANAGEMENT",
    items: [
      { name: "Analytics", href: "/analytics", icon: ChartNoAxesCombined },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

type SidebarProps = {
  onNavigate?: () => void;
};

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<string | null>(null);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const role = localStorage.getItem("user_role");
    setUserRole(role?.toUpperCase() || null);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const canAccessApprovals =
    userRole === "MANAGER" || userRole === "ADMIN";

  return (
    <aside className="flex min-h-full w-[260px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0b1020] px-4 py-6 text-white">
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="mb-10 flex items-center gap-3 px-2"
      >
        <BrandLogo showTagline />
      </Link>

      <nav className="flex-1 space-y-8">
        {navigation.map((group) => {
          const visibleItems = group.items.filter((item) => {
            if (item.href === "/approvals") {
              return canAccessApprovals;
            }

            return true;
          });

          return (
            <div key={group.section}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-500">
                {group.section}
              </p>

              <div className="space-y-1.5">
                {visibleItems.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(`${item.href}/`));

                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={`
                        group relative flex items-center gap-3
                        overflow-hidden rounded-xl px-3 py-3
                        text-sm font-medium transition-all duration-300
                        ${
                          active
                            ? "border border-blue-400/20 bg-blue-500/15 text-blue-200 shadow-[0_0_22px_rgba(59,130,246,0.08)]"
                            : "border border-transparent text-slate-400 hover:bg-white/[0.05] hover:text-white"
                        }
                      `}
                    >
                      {active && (
                        <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      )}

                      <Icon
                        size={18}
                        strokeWidth={active ? 2.2 : 1.8}
                        className={
                          active
                            ? "text-cyan-300"
                            : "text-slate-500 transition-colors group-hover:text-blue-300"
                        }
                      />

                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/10 to-indigo-500/[0.04] p-4">
        <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-blue-500/10 blur-2xl" />

        <div className="relative flex items-center gap-2">
          <Sparkles size={15} className="text-cyan-300" />
          <p className="text-sm font-semibold text-slate-200">
            SUNDEVO Workspace
          </p>
        </div>

        <p className="relative mt-2 text-xs leading-relaxed text-slate-500">
          Your operations, organized in one place.
        </p>
      </div>
    </aside>
  );
}
