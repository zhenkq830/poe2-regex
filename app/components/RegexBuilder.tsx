"use client";

import type { CategoryId, RegexResult, FilterOption } from "@/types";
import { useState, useMemo, useCallback } from "react";
import { categories } from "@/lib/data";
import { buildRegex } from "@/lib/regex-engine";
import SideNav from "./SideNav";
import CheckboxGroup from "./CheckboxGroup";
import RegexOutput from "./RegexOutput";

export default function RegexBuilder() {
  const [activeTab, setActiveTab] = useState<CategoryId>("vendor");
  const [selected, setSelected] = useState<Map<string, Set<string>>>(
    new Map(
      Object.keys(categories).map((key) => [key, new Set<string>()])
    )
  );

  const category = categories[activeTab];
  const currentSelected = selected.get(activeTab) ?? new Set();

  const handleToggle = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Map(prev);
      const current = new Set(next.get(activeTab) ?? []);
      if (current.has(id)) {
        current.delete(id);
      } else {
        current.add(id);
      }
      next.set(activeTab, current);
      return next;
    });
  }, [activeTab]);

  const clearTab = useCallback(() => {
    setSelected((prev) => {
      const next = new Map(prev);
      next.set(activeTab, new Set());
      return next;
    });
  }, [activeTab]);

  const selectedOptions = useMemo<FilterOption[]>(() => {
    const opts: FilterOption[] = [];
    for (const group of category.groups) {
      for (const opt of group.options) {
        if (currentSelected.has(opt.id)) {
          opts.push(opt);
        }
      }
    }
    return opts;
  }, [category, currentSelected]);

  const result: RegexResult = useMemo(
    () => buildRegex(selectedOptions),
    [selectedOptions]
  );

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
      {/* ======== 左侧导航栏 ======== */}
      <aside className="lg:w-56 flex-shrink-0">
        {/* 移动端：横向滚动 Tab */}
        <div className="lg:hidden flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin -mx-1 px-1">
          {[
            { id: "vendor" as const, label: "商店", icon: "💰" },
            { id: "map-mods" as const, label: "地图", icon: "🗺️" },
            { id: "modifiers" as const, label: "词缀", icon: "✨" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer
                ${
                  tab.id === activeTab
                    ? "bg-gold-glow border border-border-active text-gold-light"
                    : "glass text-text-secondary hover:text-text-primary"
                }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* 桌面端：垂直侧边导航 */}
        <div className="hidden lg:block sticky top-4">
          <SideNav active={activeTab} onChange={setActiveTab} />
        </div>
      </aside>

      {/* ======== 右侧主内容区 ======== */}
      <main className="flex-1 min-w-0">
        {/* 当前分类标题 + 清除 */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-text-primary font-bold text-base flex items-center gap-2">
            <span className="text-lg">{category.icon}</span>
            {category.label}
            <span className="text-text-dim font-normal text-xs">
              筛选条件
            </span>
          </h2>
          {currentSelected.size > 0 && (
            <button
              onClick={clearTab}
              className="text-xs text-text-dim hover:text-red-400 transition-colors cursor-pointer flex items-center gap-1"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
              </svg>
              清除当前（{currentSelected.size}）
            </button>
          )}
        </div>

        {/* 筛选条件区 */}
        <div className="max-h-[50vh] lg:max-h-[55vh] overflow-y-auto pr-1 scrollbar-thin">
          {category.groups.map((group) => (
            <CheckboxGroup
              key={group.id}
              group={group}
              selected={currentSelected}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* 正则输出区 */}
        <RegexOutput
          result={result}
          selectedOptions={selectedOptions}
          categoryName={category.label}
        />
      </main>
    </div>
  );
}
