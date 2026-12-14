
import React from "react";

type BrandLogoProps = {
  compact?: boolean;
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export default function BrandLogo({
  compact = false,
  showTagline = false,
  iconOnly = false,
  className = "",
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "h-9 w-9 shrink-0" : "h-11 w-11 shrink-0"}
        aria-label="SUNDEVO logo"
        role="img"
      >
        <defs>
          <linearGradient id="sundevo-gradient" x1="7" y1="7" x2="41" y2="41">
            <stop stopColor="#22D3EE" />
            <stop offset="0.52" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        <path
          d="M34.5 10.5C30.8 7.8 26.7 6.5 22 6.5C13.5 6.5 8 11 8 17.5C8 23 12.2 25.6 22.1 27.6C29 29 31 30.2 31 33C31 36 27.9 38 23 38C17.8 38 13.5 36.1 9.5 32.7"
          stroke="url(#sundevo-gradient)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M13.5 37.5C17.2 40.2 21.3 41.5 26 41.5C34.5 41.5 40 37 40 30.5C40 25 35.8 22.4 25.9 20.4C19 19 17 17.8 17 15"
          stroke="url(#sundevo-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>

      {!iconOnly && (
        <div className="min-w-0">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl font-extrabold tracking-tight text-white">
              SUN
            </span>
            <span className="text-xl font-extrabold tracking-tight text-blue-400">
              DEVO
            </span>
          </div>

          {showTagline && (
            <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-slate-400">
              People · Work · Grow
            </p>
          )}
        </div>
      )}
    </div>
  );
}
