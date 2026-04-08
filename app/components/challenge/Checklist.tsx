"use client";

import { useState, useEffect } from "react";

interface ChecklistProps {
  challengeId: string;
  items: string[];
}

export default function Checklist({ challengeId, items }: ChecklistProps) {
  const storageKey = `nwa-checklist-${challengeId}`;
  const [checked, setChecked] = useState<boolean[]>(() => new Array(items.length).fill(false));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === items.length) {
          setChecked(parsed);
        }
      }
    } catch {}
    setMounted(true);
  }, [storageKey, items.length]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(storageKey, JSON.stringify(checked));
    }
  }, [checked, storageKey, mounted]);

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const completed = checked.filter(Boolean).length;

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-500"
            style={{ width: `${items.length ? (completed / items.length) * 100 : 0}%` }}
          />
        </div>
        <span className="text-white/60 text-sm font-mono whitespace-nowrap">
          {completed} / {items.length}
        </span>
      </div>

      {/* Items */}
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              className="flex items-start gap-3 w-full text-left group"
            >
              <span
                className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  checked[i]
                    ? "bg-accent border-accent text-white"
                    : "border-white/30 group-hover:border-white/50"
                }`}
              >
                {checked[i] && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span
                className={`text-sm leading-relaxed transition-colors ${
                  checked[i] ? "text-white/40 line-through" : "text-white/80"
                }`}
              >
                {item}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
