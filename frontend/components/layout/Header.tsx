
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, LogOut } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { logoutUser } from "../../lib/api";
import { API_BASE_URL } from "../../lib/api-config";

type UserProfile = {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  department: string;
  phone: string;
};

type HeaderProps = {
  onMenuClick?: () => void;
};

const pageDetails: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Overview",
    subtitle: "Monitor your workspace and workflow activity.",
  },
  "/workflows": {
    title: "Workflows",
    subtitle: "Create and manage your business workflows.",
  },
  "/requests": {
    title: "My Requests",
    subtitle: "Track the status of your submitted requests.",
  },
  "/approvals": {
    title: "Approvals",
    subtitle: "Review and manage pending approval requests.",
  },
  "/analytics": {
    title: "Analytics",
    subtitle: "Understand your workflow performance.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Manage your workspace preferences.",
  },
};

export default function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) return;

      try {
        const response = await fetch(
          `${API_BASE_URL}/accounts/profile/`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch profile.");
        }

        const data: UserProfile = await response.json();
        setProfile(data);
      } catch (error) {
        console.error("Profile fetch error:", error);
      }
    }

    fetchProfile();
  }, []);

  const currentPage = pageDetails[pathname] ?? {
    title: "Workspace",
    subtitle: "Welcome to your SUNDEVO workspace.",
  };

  const displayName = profile
    ? `${profile.first_name} ${profile.last_name}`.trim() ||
      profile.username
    : "Loading...";

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      router.replace("/login");
    }
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-[84px] items-center justify-between gap-3 border-b border-white/[0.07] bg-[#080b14]/85 px-4 backdrop-blur-2xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
            {currentPage.title}
          </h1>

          <p className="mt-1 hidden truncate text-xs text-slate-500 sm:block sm:text-sm">
            {currentPage.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-right md:block">
          <p className="text-sm font-semibold text-slate-200">
            {displayName}
          </p>

          <p className="max-w-[180px] truncate text-xs text-slate-500">
            {profile?.email ?? "Loading profile..."}
          </p>
        </div>

        <Avatar name={displayName} size="md" />

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-3 py-2.5 text-sm font-semibold text-blue-200 transition hover:border-blue-400/40 hover:bg-blue-500/20 disabled:opacity-50 sm:px-4"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">
            {loggingOut ? "Logging out..." : "Logout"}
          </span>
        </button>
      </div>
    </header>
  );
}
