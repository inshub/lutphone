import { ArrowRight, Palette, SlidersHorizontal, Sparkles } from "lucide-react";

/**
 * 深色签名卡 (DESIGN hero-card-dark) · "LUT ≠ 滤镜"
 * 全页唯一回答 "为什么不是滤镜" 的位置, 只保留这一个信息:
 *   校正 -> 风格 -> 出片 三步工作流。
 * 已移除: 58/6/∞ 数据列 (首屏、系列、价格均已出现) 与 CTA 按钮 (下一屏即价格区)。
 */
const FLOW = [
  {
    icon: SlidersHorizontal,
    step: "校正",
    desc: "先把灰平的 Apple Log / Rec.709 素材还原到准确的色彩基准",
  },
  {
    icon: Palette,
    step: "风格",
    desc: "在正确基准上叠加富士、Kodak、日系电影色，肤色不跑偏",
  },
  {
    icon: Sparkles,
    step: "出片",
    desc: "剪映、Blackmagic Camera、LumaFusion、达芬奇直接导入使用",
  },
];

export function SignatureDarkCTA() {
  return (
    <section className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="bg-surface-dark text-on-dark rounded-lg px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-caption mb-4 uppercase tracking-wider text-white/60">LUT ≠ Filter</p>
            <h2 className="text-display-md font-normal">不是滤镜，是一套调色工作流</h2>
            <p className="text-body-md mt-4 leading-relaxed text-white/75">
              滤镜直接改变观感，套在 Log 素材上容易发灰、偏色。LUT 先校正、再风格化，每一步都可控。
            </p>
          </div>

          <ol className="mx-auto mt-10 grid max-w-5xl gap-3 md:mt-12 md:grid-cols-3 md:gap-10">
            {FLOW.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="relative flex gap-4 rounded-md border border-white/12 bg-white/[0.04] p-4 md:block md:p-6"
                >
                  <div className="flex shrink-0 items-start justify-between md:items-center">
                    <span className="flex size-10 items-center justify-center rounded-full bg-white/10">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="hidden text-xs text-white/45 tabular-nums md:inline">0{idx + 1}</span>
                  </div>
                  <div className="min-w-0 md:mt-5">
                    <h3 className="text-title-md">
                      <span className="mr-2 text-xs text-white/45 tabular-nums md:hidden">0{idx + 1}</span>
                      {item.step}
                    </h3>
                    <p className="text-body-md mt-1 leading-relaxed text-white/70 md:mt-1.5">{item.desc}</p>
                  </div>
                  {/* 步骤间箭头: 位于两卡间距 (gap-10) 正中 */}
                  {idx < FLOW.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      className="absolute top-1/2 -right-[30px] hidden size-5 -translate-y-1/2 text-white/35 md:block"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
