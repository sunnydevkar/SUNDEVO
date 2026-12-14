
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  hoverEffect?: boolean;
};

export default function Card({
  children,
  hoverEffect = true,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-[#111827]/80
        p-5
        shadow-[0_8px_32px_rgba(0,0,0,0.18)]
        backdrop-blur-xl
        transition-all duration-300 ease-out
                ${
          hoverEffect
            ? "hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)] active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)]"
            : ""
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
