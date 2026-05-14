import type { Category } from "@/types";

export const mapModsData: Category = {
  id: "map-mods",
  label: "地图词缀",
  icon: "🗺️",
  groups: [
    {
      id: "dangerous",
      label: "危险词缀（需规避）",
      description: "对大多数 BD 不利的词缀，注意检查",
      options: [
        { id: "no-regen", label: "无法回复", regex: "无法回复" },
        { id: "no-leech", label: "无法偷取", regex: "无法偷取" },
        { id: "minus-res", label: "抗性降低", regex: "抗性.*降低|抗性.*减少" },
        { id: "minus-max-res", label: "最大抗性降低", regex: "最大抗性.*降低" },
        { id: "reflect-ele", label: "元素反射", regex: "反射.*元素" },
        { id: "reflect-phys", label: "物理反射", regex: "反射.*物理" },
        { id: "curse-ele-weak", label: "元素虚弱诅咒", regex: "元素虚弱" },
        { id: "curse-temp-chains", label: "时空锁链诅咒", regex: "时空锁链" },
        { id: "less-armour", label: "护甲降低", regex: "护甲.*降低" },
        { id: "less-evasion", label: "闪避降低", regex: "闪避.*降低" },
        { id: "less-block", label: "格挡降低", regex: "格挡.*降低" },
        { id: "less-aoe", label: "范围缩小", regex: "范围.*缩小" },
      ],
    },
    {
      id: "monster-buff",
      label: "怪物增强",
      options: [
        { id: "monster-dmg", label: "怪物增伤", regex: "怪物.*伤害.*提高|怪物.*额外" },
        { id: "monster-speed", label: "怪物加速", regex: "怪物.*速度.*提高" },
        { id: "monster-life", label: "怪物生命增加", regex: "怪物.*生命.*提高" },
        { id: "monster-crit", label: "怪物暴击", regex: "怪物.*暴击" },
        { id: "monster-extra-ele", label: "怪物额外元素伤害", regex: "怪物.*额外.*伤害" },
        { id: "ailment-avoid", label: "怪物免疫异常", regex: "避免.*元素.*异常|免疫.*异常" },
      ],
    },
    {
      id: "positive",
      label: "正面效果（优先选择）",
      options: [
        { id: "more-quant", label: "物品数量提高", regex: "物品数量.*提高" },
        { id: "more-rarity", label: "物品稀有度提高", regex: "物品稀有度.*提高" },
        { id: "more-pack", label: "怪物群规模", regex: "怪物群.*规模" },
        { id: "more-rare-mobs", label: "更多稀有怪物", regex: "更多.*稀有" },
      ],
    },
    {
      id: "boss",
      label: "首领相关",
      options: [
        { id: "boss-double", label: "双首领", regex: "两个.*首领|双首领" },
        { id: "boss-dmg", label: "首领增伤", regex: "首领.*伤害.*提高|首领.*额外" },
        { id: "boss-life", label: "首领生命增加", regex: "首领.*生命.*提高" },
      ],
    },
    {
      id: "ground",
      label: "地面效果",
      options: [
        { id: "burning-ground", label: "燃烧地面", regex: "燃烧地面" },
        { id: "chilled-ground", label: "冰缓地面", regex: "冰缓地面" },
        { id: "shocked-ground", label: "感电地面", regex: "感电地面" },
        { id: "desecrated-ground", label: "亵渎地面", regex: "亵渎地面" },
      ],
    },
  ],
};
