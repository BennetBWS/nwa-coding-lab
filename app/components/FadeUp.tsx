"use client";

import { useInView } from "@/lib/hooks/useInView";

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "li";
  delay?: number;
  stagger?: number;
}

export default function FadeUp({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
}: FadeUpProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <Tag
      ref={ref as any}
      className={`fade-up ${isInView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

interface FadeUpGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function FadeUpGroup({
  children,
  className = "",
  stagger = 80,
}: FadeUpGroupProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  const items = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <div
          key={i}
          className={`fade-up ${isInView ? "is-visible" : ""}`}
          style={{ transitionDelay: `${i * stagger}ms` }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
