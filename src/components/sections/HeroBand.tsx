import { ArrowRight } from "lucide-react";
import { TOTAL_LUT_COUNT } from "@/lib/luts";

/**
 * Hero (DESIGN hero-band)
 * 全幅白色画布, 无渐变无 mesh —— 信任留白做框。
 * display-lg 标题 + body 副标 + 主/次按钮对 (DESIGN signature button pair)。
 * 章节垂直节奏 96px (section-pad)。
 */
export function HeroBand({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="mx-auto max-w-3xl text-center">
          {/* 小标 */}
          <p className="text-caption text-muted mb-6 uppercase tracking-wider">
            Apple Log · Rec.709 · Film Stocks
          </p>

          {/* 主标: display-lg, weight 400 (DESIGN: 不加粗) */}
          <h1 className="text-display-lg text-ink">
            把电影级色彩，
            <br />
            装进你的 iPhone。
          </h1>

          {/* 副标 */}
          <p className="text-title-md text-muted mx-auto mt-6 max-w-2xl leading-relaxed">
            {TOTAL_LUT_COUNT} 款 LUT 覆盖 Apple Log 还原、富士胶片模拟、经典胶片库存与日系电影色。
            从正确还原到风格创作，一套完成手机影像调色。
          </p>

          {/* 按钮 pair: primary (近黑实心) + secondary (白描边) */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onBuy}
              className="bg-primary text-on-primary rounded-lg px-8 py-4 text-base font-medium shadow-sm transition-all active:bg-primary-active active:scale-[0.98]"
            >
              获取完整 LUT 全库
            </button>
            <a
              href="#filters"
              className="text-ink border-hairline bg-canvas hover:border-ink/30 flex items-center gap-2 rounded-lg border px-8 py-4 text-base font-medium transition-colors"
            >
              查看全部系列
              <ArrowRight className="size-4" />
            </a>
          </div>

          {/* 置信度提示 */}
          <p className="text-body-md text-muted mt-6">
            一次性购买 · 永久使用 · .cube 与 zip 包适配主流剪辑软件
          </p>
        </div>

        <div className="mt-16 overflow-hidden rounded-lg border border-hairline shadow-sm">
          <div className="relative aspect-[16/9] min-h-[320px] bg-surface-dark">
            <img
              src="https://images.blackmagicdesign.com/images/products/blackmagiccamera/techspecs/hero/blackmagiccameraios-xl.jpg"
              alt="iPhone 使用 Blackmagic Camera 拍摄 Apple Log 视频并套用 LUT 监看"
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="block h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/45" />
            <div className="absolute inset-x-0 bottom-0 grid md:grid-cols-2">
              <div className="border-t border-white/20 bg-black/35 p-5 text-white backdrop-blur-sm md:border-r">
                <p className="text-caption uppercase tracking-wider text-white/70">Before</p>
                <p className="text-title-sm mt-1">Apple Log / Rec.709 原始素材</p>
              </div>
              <div className="border-t border-white/20 bg-black/35 p-5 text-white backdrop-blur-sm">
                <p className="text-caption uppercase tracking-wider text-white/70">After · LUTphone</p>
                <p className="text-title-sm mt-1">校正、胶片模拟与电影色一次完成</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
