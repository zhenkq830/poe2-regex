"use client";

import type { CategoryId } from "@/types";

const navItems: { id: CategoryId; label: string; icon: string; desc: string }[] = [
  { id: "vendor", label: "商店", icon: "💰", desc: "Vendor" },
  { id: "map-mods", label: "地图词缀", icon: "🗺️", desc: "Map Mods" },
  { id: "modifiers", label: "词缀搜索", icon: "✨", desc: "Modifiers" },
];

interface Props {
  active: CategoryId;
  onChange: (id: CategoryId) => void;
}

export default function SideNav({ active, onChange }: Props) {
  return (
    <nav className="flex flex-col gap-1">
      {/* 桌面端标题 */}
      <div className="hidden lg:block mb-3 px-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-text-dim">
          筛选分类
        </p>
      </div>

      {navItems.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
              transition-all duration-200 cursor-pointer w-full text-left
              ${
                isActive
                  ? "bg-gold-glow border border-border-active text-gold-light shadow-[0_0_16px_rgba(201,164,75,0.1)]"
                  : "text-text-secondary hover:text-text-primary hover:bg-[rgba(255,255,255,0.03)] border border-transparent"
              }`}
          >
            {/* 图标 */}
            <span className="text-lg flex-shrink-0 w-7 text-center transition-transform duration-200 group-hover:scale-110">
              {item.icon}
            </span>

            {/* 标签 */}
            <div className="flex flex-col min-w-0">
              <span className="text-sm leading-tight truncate">{item.label}</span>
              <span className="text-[10px] text-text-dim leading-tight truncate">
                {item.desc}
              </span>
            </div>

            {/* 激活指示条 */}
            {isActive && (
              <span className="ml-auto w-1 h-5 rounded-full bg-gold flex-shrink-0 shadow-[0_0_6px_rgba(201,164,75,0.5)]" />
            )}
          </button>
        );
      })}

      {/* 底部提示 */}
      <div className="hidden lg:block mt-4 mx-2 p-3 rounded-lg border border-border-subtle bg-[rgba(255,255,255,0.015)]">
        <p className="text-[10px] text-text-dim leading-relaxed">
          勾选条件后，正则实时生成。粘贴到游戏仓库搜索框
          <kbd className="inline-block mt-1 px-1.5 py-0.5 text-[9px] font-mono bg-black/30 rounded border border-border-subtle">
            Ctrl+V
          </kbd>{" "}
          即可使用
        </p>
      </div>
    </nav>
  );
}
