import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POE2 正则生成器 — 流放之路2仓库搜索工具",
  description:
    "流放之路2（Path of Exile 2）简体中文客户端仓库搜索正则表达式生成工具。支持商店配方、地图词缀、物品属性、石碑、词缀等分类，可视化勾选条件，实时生成中文正则，一键复制到游戏内使用。",
  keywords: [
    "POE2",
    "流放之路2",
    "正则表达式",
    "正则生成器",
    "仓库搜索",
    "物品筛选",
    "商人配方",
    "地图词缀",
    "石碑搜索",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-root text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
