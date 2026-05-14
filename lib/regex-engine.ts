import type { FilterOption, RegexResult } from "@/types";

/**
 * 将已选中的筛选项列表合并为 POE2 仓库搜索正则字符串。
 *
 * POE2 仓库搜索语法：
 * - 空格分隔多个条件 = AND
 * - 引号内的 | = OR
 * - 引号内 ! 前缀 = NOT
 *
 * 输出示例: "rare" "ilvl: 8[5-9]" "quality: \+1[5-9]%"
 */
export function buildRegex(selected: FilterOption[]): RegexResult {
  if (selected.length === 0) {
    return { regex: "", explanation: ["尚未选择任何筛选条件"] };
  }

  const parts: string[] = [];
  const explanation: string[] = [];

  for (const opt of selected) {
    const isNegated = opt.regex.startsWith("!");

    if (isNegated) {
      const term = opt.regex.slice(1);
      parts.push(`"!${term}"`);
      explanation.push(`排除: ${opt.label}`);
    } else {
      parts.push(`"${opt.regex}"`);
      explanation.push(
        opt.description ? `${opt.label}（${opt.description}）` : opt.label
      );
    }
  }

  return {
    regex: parts.join(" "),
    explanation,
  };
}

/**
 * 返回正则匹配的人类可读要点
 */
export function summarize(selected: FilterOption[]): string[] {
  const groups = new Map<string, FilterOption[]>();
  for (const opt of selected) {
    const key = opt.id.split("-")[0];
    const list = groups.get(key) || [];
    list.push(opt);
    groups.set(key, list);
  }
  return Array.from(groups.values()).map((opts) =>
    opts.map((o) => o.label).join(" + ")
  );
}
