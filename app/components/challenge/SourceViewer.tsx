"use client";

import { useState } from "react";

interface SourceFile {
  name: string;
  language: string;
  content: string;
  highlighted: string;
}

interface SourceViewerProps {
  files: SourceFile[];
}

export default function SourceViewer({ files }: SourceViewerProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!files.length) return null;

  const active = files[activeTab];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-line rounded-2xl overflow-hidden">
      {/* Tab bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-bg2 border-b border-line">
        <div className="flex gap-1">
          {files.map((f, i) => (
            <button
              key={f.name}
              onClick={() => { setActiveTab(i); setCopied(false); }}
              className={`text-xs px-3 py-1.5 rounded-md font-mono transition-colors ${
                activeTab === i
                  ? "bg-bg text-text font-medium"
                  : "text-muted hover:text-text"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className="text-xs px-3 py-1 rounded-md border border-line text-muted hover:text-text transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-auto max-h-[500px] bg-[#1e1e2e]">
        <div
          className="p-4 text-sm font-mono leading-relaxed [&_pre]:!bg-transparent [&_pre]:!m-0 [&_pre]:!p-0"
          dangerouslySetInnerHTML={{ __html: active.highlighted }}
        />
      </div>
    </div>
  );
}
