
import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
  className?: string;
};

const variants = {
  success:
    "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300",

  warning:
    "border border-amber-400/20 bg-amber-400/10 text-amber-300",

  danger:
    "border border-rose-400/20 bg-rose-400/10 text-rose-300",

  info:
    "border border-blue-400/20 bg-blue-400/10 text-blue-300",

  neutral:
    "border border-slate-400/20 bg-slate-400/10 text-slate-300",
};

export default function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center whitespace-nowrap
        rounded-full px-2.5 py-1
        text-xs font-semibold tracking-wide
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
