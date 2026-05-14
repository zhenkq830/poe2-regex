"use client";

import type { FilterOption, FilterGroup } from "@/types";

interface Props {
  group: FilterGroup;
  selected: Set<string>;
  onToggle: (id: string) => void;
}

export default function CheckboxGroup({ group, selected, onToggle }: Props) {
  return (
    <fieldset className="mb-5 animate-fade-in">
      {/* 分组标题 */}
      <legend className="flex items-center gap-2 text-text-primary font-semibold text-sm mb-2 w-full">
        <span className="w-1 h-4 rounded-full bg-gold/50 flex-shrink-0" />
        {group.label}
        {group.options.some((o) => selected.has(o.id)) && (
          <span className="text-[10px] text-gold-light bg-gold-glow px-1.5 py-0.5 rounded font-normal">
            {group.options.filter((o) => selected.has(o.id)).length}
          </span>
        )}
      </legend>

      {group.description && (
        <p className="text-text-dim text-xs mb-2.5 ml-3">{group.description}</p>
      )}

      {/* 网格布局：手机1列，平板2列，桌面3列 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-1.5">
        {group.options.map((opt) => (
          <CheckboxItem
            key={opt.id}
            option={opt}
            checked={selected.has(opt.id)}
            onToggle={() => onToggle(opt.id)}
          />
        ))}
      </div>
    </fieldset>
  );
}

function CheckboxItem({
  option,
  checked,
  onToggle,
}: {
  option: FilterOption;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      className={`group flex items-start gap-2.5 p-2.5 rounded-lg cursor-pointer
        transition-all duration-200 select-none
        ${
          checked
            ? "glass-card-active shadow-[0_0_12px_rgba(201,164,75,0.08)]"
            : "glass-card hover:border-border-subtle"
        }`}
    >
      {/* 隐藏的原生复选框：提供点击交互和键盘无障碍 */}
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="sr-only"
      />

      {/* 自定义视觉复选框 */}
      <span
        className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded border transition-all duration-200
          flex items-center justify-center
          ${
            checked
              ? "bg-gold border-gold shadow-[0_0_6px_rgba(201,164,75,0.35)]"
              : "border-border bg-white/5 group-hover:border-border"
          }`}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-black" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M2 6l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>

      {/* 文字内容 */}
      <div className="min-w-0">
        <div className={`text-sm font-medium truncate transition-colors duration-200 ${
          checked ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"
        }`}>
          {option.label}
        </div>
        {option.description && (
          <div className="text-[11px] text-text-dim mt-0.5 leading-tight line-clamp-2">
            {option.description}
          </div>
        )}
      </div>
    </label>
  );
}
