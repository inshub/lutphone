import { ArrowRight } from "lucide-react";

import { BeforeAfterSlider, type SliderScene } from "@/components/BeforeAfterSlider";
import { Button } from "@/components/ui/button";
import { TOTAL_LUT_COUNT } from "@/lib/luts";
import { ORIGINAL_PRICE, PRICE } from "@/lib/pricing";

/** 对比场景: 成片为真实 LUT 输出 (public/compare) */
const HERO_SCENES: SliderScene[] = [
  {
    id: "classic-chrome",
    label: "富士 Classic Chrome",
    beforeLabel: "Apple Log 原片",
    lutName: "Fujifilm Classic Chrome",
    synthetic: true,
    alt: "公路峡谷画面：左侧为 Apple Log 原片，右侧套用富士 Classic Chrome LUT",
  },
  {
    id: "velvia",
    label: "富士 Velvia",
    beforeLabel: "Apple Log 原片",
    lutName: "Fujifilm Velvia",
    synthetic: true,
    alt: "蓝天下手持摄影机：左侧为 Apple Log 原片，右侧套用富士 Velvia LUT",
  },
  {
    id: "iwai",
    label: "岩井俊二日系",
    beforeLabel: "Apple Log 原片",
    lutName: "Rec.709 还原 + Iwai Shunji 02",
    synthetic: true,
    alt: "户外手持场记板：左侧为 Apple Log 原片，右侧经 Rec.709 还原后套用岩井俊二日系电影色 LUT",
  },
  {
    id: "kodak-gold",
    label: "Kodak Gold 200",
    beforeLabel: "Apple Log 原片",
    lutName: "Rec.709 还原 + Kodak Gold 200",
    synthetic: true,
    alt: "演唱会彩带画面：左侧为 Apple Log 原片，右侧经 Rec.709 还原后套用 Kodak Gold 200 胶片 LUT",
  },
];

/**
 * Hero (DESIGN hero-band)
 * 文案 + 价格前置的主次按钮 + 可拖动的前后对比 (首屏即展示产品价值)。
 */
export function HeroBand({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="bg-canvas pt-10 pb-14 md:pt-20 md:pb-24">
      <div className="container-edit">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-caption text-muted mb-4 uppercase tracking-wider md:mb-5">
            Apple Log · Rec.709 · Film Stocks
          </p>

          <h1 className="text-display-lg text-ink">
            把电影级色彩，
            <br />
            装进你的 iPhone。
          </h1>

          <p className="text-title-md text-muted mx-auto mt-4 max-w-2xl leading-relaxed text-pretty md:mt-5">
            {TOTAL_LUT_COUNT} 款 .cube LUT，覆盖 Apple Log 还原、富士胶片模拟、经典胶片与日系电影色。
            拍完套用，一步出片。
          </p>

          <div className="mt-7 flex flex-col items-stretch md:mt-8 justify-center gap-3 sm:flex-row sm:items-center">
            <Button type="button" onClick={onBuy} size="lg">
              ¥{PRICE} 获取全部 {TOTAL_LUT_COUNT} 款
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#filters">
                先看看有哪些风格
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>

          <p className="text-body-md text-muted mt-4">
            <span className="line-through">¥{ORIGINAL_PRICE}</span>
            <span aria-hidden> · </span>一次购买 · 永久使用 · 免费更新
          </p>
        </div>

        <BeforeAfterSlider scenes={HERO_SCENES} className="mt-10 md:mt-14" />
      </div>
    </section>
  );
}
