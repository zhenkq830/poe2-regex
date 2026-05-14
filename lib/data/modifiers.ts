import type { Category } from "@/types";

export const modifierData: Category = {
  id: "modifiers",
  label: "词缀搜索",
  icon: "✨",
  groups: [
    {
      id: "defence",
      label: "防御",
      options: [
        { id: "max-life", label: "最大生命", regex: "最大生命" },
        { id: "max-es", label: "最大能量护盾", regex: "能量护盾" },
        { id: "spirit", label: "精魂", regex: "精魂" },
        { id: "armour", label: "护甲", regex: "护甲" },
        { id: "evasion", label: "闪避", regex: "闪避" },
      ],
    },
    {
      id: "resist",
      label: "抗性",
      options: [
        { id: "fire-res", label: "火焰抗性", regex: "火焰抗性" },
        { id: "cold-res", label: "冰霜抗性", regex: "冰霜抗性" },
        { id: "light-res", label: "闪电抗性", regex: "闪电抗性" },
        { id: "chaos-res", label: "混沌抗性", regex: "混沌抗性" },
        { id: "all-ele-res", label: "所有元素抗性", regex: "所有元素抗性" },
      ],
    },
    {
      id: "offence",
      label: "攻击",
      options: [
        { id: "phys-dmg", label: "物理伤害", regex: "物理伤害" },
        { id: "ele-dmg", label: "元素伤害", regex: "元素伤害" },
        { id: "fire-dmg", label: "火焰伤害", regex: "火焰伤害" },
        { id: "cold-dmg", label: "冰霜伤害", regex: "冰霜伤害" },
        { id: "light-dmg", label: "闪电伤害", regex: "闪电伤害" },
        { id: "chaos-dmg", label: "混沌伤害", regex: "混沌伤害" },
        { id: "attack-speed", label: "攻击速度", regex: "攻击速度" },
        { id: "cast-speed", label: "施法速度", regex: "施法速度" },
        { id: "crit-chance", label: "暴击率", regex: "暴击率" },
        { id: "crit-multi", label: "暴击伤害加成", regex: "暴击伤害加成|暴击加成" },
      ],
    },
    {
      id: "attr",
      label: "属性",
      options: [
        { id: "strength", label: "力量", regex: "力量" },
        { id: "dexterity", label: "敏捷", regex: "敏捷" },
        { id: "intelligence", label: "智力", regex: "智力" },
        { id: "all-attr", label: "所有属性", regex: "所有属性" },
      ],
    },
    {
      id: "utility",
      label: "通用",
      options: [
        { id: "move-speed", label: "移动速度", regex: "移动速度" },
        { id: "rarity", label: "物品稀有度", regex: "物品稀有度" },
        { id: "spell-dmg", label: "法术伤害", regex: "法术伤害" },
        { id: "dot-multi", label: "持续伤害加成", regex: "持续伤害加成" },
      ],
    },
  ],
};
