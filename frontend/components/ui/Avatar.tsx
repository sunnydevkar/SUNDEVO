
type AvatarProps = {
  name: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export default function Avatar({
  name,
  size = "md",
}: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-label={name}
      title={name}
      className={`
        flex shrink-0 items-center justify-center
        rounded-full
        border border-cyan-300/30
        bg-gradient-to-br from-blue-500/30 via-indigo-500/30 to-cyan-400/20
        font-semibold text-cyan-100
        ring-2 ring-white/5
        shadow-[0_0_18px_rgba(59,130,246,0.18)]
        ${sizes[size]}
      `}
    >
      {initials || "U"}
    </div>
  );
}
