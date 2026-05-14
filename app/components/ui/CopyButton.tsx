"use client";

import { useState } from "react";

type CopyState = "idle" | "copied" | "error";

export default function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>("idle");

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 2000);
    }
  };

  const label: Record<CopyState, string> = {
    idle: "复制正则",
    copied: "已复制！",
    error: "复制失败",
  };

  const style: Record<CopyState, string> = {
    idle: "bg-gold/90 hover:bg-gold text-black shadow-[0_2px_12px_rgba(201,164,75,0.2)] hover:shadow-[0_4px_20px_rgba(201,164,75,0.35)]",
    copied: "bg-emerald-500/90 text-black shadow-[0_0_16px_rgba(16,185,129,0.3)]",
    error: "bg-red-500/80 text-white",
  };

  return (
    <button
      onClick={handleCopy}
      disabled={!text || state !== "idle"}
      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200
        disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer
        active:scale-95 ${style[state]}`}
    >
      <span className="flex items-center gap-1.5">
        {state === "idle" && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </svg>
        )}
        {label[state]}
      </span>
    </button>
  );
}
