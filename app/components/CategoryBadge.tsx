interface CategoryBadgeProps {
  name: string;
  color: string;
  icon?: string;
  size?: "sm" | "md";
  variant?: "light" | "dark";
}

export default function CategoryBadge({
  name,
  color,
  icon,
  size = "sm",
  variant = "light",
}: CategoryBadgeProps) {
  const sizeClasses = size === "md" ? "text-xs px-2.5 py-1" : "text-[11px] px-2 py-0.5";

  const style =
    variant === "dark"
      ? { color: color, borderColor: `rgba(255,255,255,0.2)` }
      : { color: color, borderColor: `${color}40` };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium border ${sizeClasses}`}
      style={style}
    >
      {icon && <span>{icon}</span>}
      {name}
    </span>
  );
}
