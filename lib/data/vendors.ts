import type { Category } from "@/types";

export const vendorData: Category = {
  id: "vendor",
  label: "商店",
  icon: "💰",
  groups: [
    {
      id: "rarity",
      label: "稀有度",
      options: [
        { id: "normal", label: "普通（白装）", regex: "普通" },
        { id: "magic", label: "魔法（蓝装）", regex: "魔法" },
        { id: "rare", label: "稀有（黄装）", regex: "稀有" },
        { id: "unique", label: "传奇（暗金）", regex: "传奇" },
      ],
    },
    {
      id: "item-level",
      label: "物品等级",
      options: [
        { id: "ilvl-60-74", label: "物品等级 60-74", regex: "物品等级: 6[0-9]|物品等级: 7[0-4]" },
        { id: "ilvl-75-plus", label: "物品等级 75+", regex: "物品等级: 7[5-9]|物品等级: [89][0-9]" },
        { id: "ilvl-80-plus", label: "物品等级 80+", regex: "物品等级: [89][0-9]" },
      ],
    },
    {
      id: "quality",
      label: "品质",
      options: [
        { id: "qual-has", label: "有品质", regex: "品质: \\+[0-9]+%" },
        { id: "qual-10", label: "品质 ≥ 10%", regex: "品质: \\+1[0-9]%|品质: \\+[2-9][0-9]%" },
        { id: "qual-15", label: "品质 ≥ 15%", regex: "品质: \\+1[5-9]%|品质: \\+[2-9][0-9]%" },
        { id: "qual-20", label: "品质 20%（满）", regex: "品质: \\+20%" },
      ],
    },
    {
      id: "corrupted",
      label: "腐化",
      options: [
        { id: "corrupted-yes", label: "已腐化", regex: "已腐化" },
        { id: "corrupted-no", label: "未腐化", regex: "!已腐化" },
      ],
    },
  ],
};
