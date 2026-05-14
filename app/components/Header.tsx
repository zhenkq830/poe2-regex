export default function Header() {
  return (
    <header className="mb-6 lg:mb-8">
      {/* Logo 行 */}
      <div className="flex items-center gap-3 mb-1.5">
        {/* POE2 图标占位 */}
        <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center flex-shrink-0">
          <span className="text-gold text-sm font-bold">P2</span>
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-text-primary">
            POE2{" "}
            <span className="text-gold">正则生成器</span>
          </h1>
        </div>
      </div>
      <p className="text-text-dim text-xs lg:text-sm pl-12 lg:pl-[52px] leading-relaxed max-w-lg">
        流放之路2 仓库搜索正则表达式工具 — 勾选条件，实时生成，一键复制到游戏内使用
      </p>
    </header>
  );
}
