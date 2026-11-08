/**
 * 使用步骤 (DESIGN cream-callout-card + demo-grid)
 * 奶油色 callout band 承载 3 步流程, 圆角 md(10), 内边距 lg(24)。
 * 章节节奏: 深色 CTA -> 奶油 callout (DESIGN 推荐的暖色回落)。
 */
const STEPS = [
  {
    num: "01",
    title: "购买卡密",
    desc: "在第三方商品页完成支付，复制收到的卡密。",
    accent: "var(--signature-coral)",
  },
  {
    num: "02",
    title: "输入解锁",
    desc: "回到本站输入卡密，在本机解锁 58 款 LUT 全库。",
    accent: "var(--signature-forest)",
  },
  {
    num: "03",
    title: "下载套用",
    desc: "从站内下载完整包或系列包，解压后导入剪辑软件即可使用。",
    accent: "var(--primary)",
  },
];

export function HowItWorks({ onBuy }: { onBuy: () => void }) {
  return (
    <section
      id="how"
      className="section-pad relative overflow-hidden bg-canvas"
    >
      <div className="container-edit relative">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-caption text-muted mb-4 uppercase tracking-wider">
            三步开始
          </p>
          <h2 className="text-display-md text-ink">从购买到套用，不到 5 分钟</h2>
        </div>

        {/* 奶油 callout band */}
        <div
          className="border-hairline relative overflow-hidden rounded-md border p-6 shadow-sm md:p-10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.68) 48%, rgba(255,255,255,0.54) 100%), linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.78) 100%), url('./assets/how-it-works-bg.webp')",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        >
          <div className="relative grid gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => (
              <div key={step.num} className="relative">
                {/* 连接线 (桌面) */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="absolute top-8 -right-3 hidden h-px w-6 md:block"
                    style={{ background: "var(--border-strong)" }}
                    aria-hidden
                  />
                )}
                <div
                  className="flex size-16 items-center justify-center rounded-full text-on-dark text-title-sm font-medium"
                  style={{ background: step.accent }}
                >
                  {step.num}
                </div>
                <h3 className="text-title-md text-ink mt-6">{step.title}</h3>
                <p className="text-body-md text-muted mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-10 text-center">
            <button
              type="button"
              onClick={onBuy}
              className="bg-primary text-on-primary rounded-lg px-8 py-4 text-base font-medium shadow-sm transition-all active:bg-primary-active active:scale-[0.98]"
            >
              开始第一步
            </button>
          </div>
        </div>

        {/* 剪辑软件导入指引 (小字补充) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="border-hairline rounded-md border p-6">
            <h3 className="text-label-md text-ink">LumaFusion (iPhone)</h3>
            <p className="text-body-md text-muted mt-2 leading-relaxed">
              导入 .cube 到特效 → 颜色 → LUT，拖到 Apple Log 片段即可。
            </p>
          </div>
          <div className="border-hairline rounded-md border p-6">
            <h3 className="text-label-md text-ink">DaVinci Resolve</h3>
            <p className="text-body-md text-muted mt-2 leading-relaxed">
              调色页面右键节点 → LUT → 浏览，选择对应 .cube 文件应用。
            </p>
          </div>
          <div className="border-hairline rounded-md border p-6">
            <h3 className="text-label-md text-ink">ProRAW 后期</h3>
            <p className="text-body-md text-muted mt-2 leading-relaxed">
              在 Lightroom / 捕光 中将 LUT 作为颜色配置文件套用到 ProRAW。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
