"use client";

import type { RegexResult, FilterOption } from "@/types";
import CopyButton from "./ui/CopyButton";

interface Props {
  result: RegexResult;
  selectedOptions: FilterOption[];
  categoryName: string;
}

export default function RegexOutput({ result, selectedOptions, categoryName }: Props) {
  const hasContent = result.regex.length > 0;

  return (
    <div className="mt-8 animate-slide-up">
      {/* 标题栏 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-5 h-5 rounded bg-gold/15 border border-gold/20 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a44b" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </span>
          <h2 className="text-text-primary font-bold text-sm">
            {hasContent
              ? `生成结果（${selectedOptions.length} 个条件）`
              : "生成的正则表达式"}
          </h2>
        </div>
        {hasContent && <CopyButton text={result.regex} />}
      </div>

      {/* 正则代码卡片 */}
      <div className={`rounded-xl overflow-hidden transition-all duration-300 ${
        hasContent
          ? "border border-gold/20 shadow-[0_0_24px_rgba(201,164,75,0.06)]"
          : "border border-border-subtle"
      }`}>
        {hasContent ? (
          <>
            {/* 正则显示区 */}
            <div className="bg-black/60 p-4 sm:p-5">
              <code className="block w-full text-cyan text-sm sm:text-base font-mono break-all select-all leading-relaxed">
                {result.regex}
              </code>
            </div>

            {/* 使用说明条 */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gold-glow/50 border-t border-gold/10">
              <span className="text-[10px] text-gold-light/80">
                复制后粘贴到 POE2 游戏仓库搜索框，按回车搜索
              </span>
              <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-black/30 text-text-dim border border-border-subtle font-mono">
                Ctrl+V
              </kbd>
            </div>
          </>
        ) : (
          <div className="bg-black/30 p-6 text-center">
            <p className="text-text-dim text-sm">
              在上方勾选筛选条件，正则表达式将在此实时生成
            </p>
          </div>
        )}
      </div>

      {/* 逐条中文解释 */}
      {selectedOptions.length > 0 && (
        <div className="mt-4 p-4 rounded-xl border border-border-subtle bg-[rgba(255,255,255,0.01)]">
          <h3 className="flex items-center gap-2 text-xs font-semibold text-text-secondary uppercase tracking-wide mb-3">
            <span className="w-1 h-3 rounded-full bg-purple/60" />
            匹配规则详解
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {selectedOptions.map((opt) => {
              const isNegated = opt.regex.startsWith("!");
              return (
                <div
                  key={opt.id}
                  className="flex items-start gap-2 text-xs p-2 rounded-lg bg-[rgba(255,255,255,0.015)]"
                >
                  <span
                    className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      isNegated ? "bg-red-400" : "bg-emerald-400"
                    }`}
                  />
                  <span className={isNegated ? "text-red-300/80" : "text-text-secondary"}>
                    <span className="font-medium text-text-primary">
                      {isNegated ? "排除" : "匹配"}
                    </span>
                    <span className="mx-1">—</span>
                    {opt.label}
                    {opt.description && (
                      <span className="text-text-dim ml-1">（{opt.description}）</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
