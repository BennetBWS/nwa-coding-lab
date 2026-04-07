interface LevelBadgeProps {
  name: string;
  color: string;
  variant?: "light" | "dark";
}

export default function LevelBadge({ name, color, variant = "light" }: LevelBadgeProps) {
  const style =
    variant === "dark"
      ? { color: color, borderColor: `rgba(255,255,255,0.2)` }
      : { color: color, borderColor: `${color}40` };

  return (
    <span
      className="inline-flex items-center text-[11px] px-2 py-0.5 rounded-full font-medium border"
      style={style}
    >
      {name}
    </span>
  );
}
