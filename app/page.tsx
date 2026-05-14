import Header from "./components/Header";
import RegexBuilder from "./components/RegexBuilder";

export default function Home() {
  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Header />
      <RegexBuilder />

      {/* 页脚 */}
      <footer className="mt-10 pt-5 border-t border-border-subtle text-center">
        <p className="text-text-dim text-[11px]">
          POE2 正则生成器 · 非官方社区工具 · 数据基于《流放之路2》游戏机制
        </p>
      </footer>
    </div>
  );
}
