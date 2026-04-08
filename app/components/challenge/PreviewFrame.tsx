"use client";

import { useState } from "react";

interface PreviewFrameProps {
  src: string;
  title: string;
}

const VIEWPORTS = [
  { label: "Desktop", width: "100%", icon: "🖥" },
  { label: "Tablet", width: "768px", icon: "📱" },
  { label: "Mobile", width: "390px", icon: "📲" },
] as const;

export default function PreviewFrame({ src, title }: PreviewFrameProps) {
  const [viewport, setViewport] = useState(0);

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {VIEWPORTS.map((vp, i) => (
            <button
              key={vp.label}
              onClick={() => setViewport(i)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                viewport === i
                  ? "border-white/30 text-white bg-white/10"
                  : "border-white/10 text-white/50 hover:text-white/70"
              }`}
            >
              {vp.icon} {vp.label}
            </button>
          ))}
        </div>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-accent hover:text-accent-hover transition-colors"
        >
          フル画面で開く →
        </a>
      </div>

      {/* Frame */}
      <div className="border border-white/10 rounded-3xl overflow-hidden bg-white transition-all duration-300"
        style={{ maxWidth: VIEWPORTS[viewport].width, margin: "0 auto" }}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1D1D1F] border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
          <span className="text-[11px] text-white/40 ml-2 font-mono truncate">
            {src}
          </span>
        </div>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="w-full h-[600px] md:h-[700px]"
        />
      </div>
    </div>
  );
}
