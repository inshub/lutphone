import { useState } from "react";
import { ArrowRight, ArrowLeft, Play } from "lucide-react";

import { BeforeAfterSlider, type SliderScene } from "@/components/BeforeAfterSlider";

import { TOTAL_LUT_COUNT } from "@/lib/luts";
import { PRICE } from "@/lib/pricing";

/** 对比场景: 成片为真实 LUT 输出 (public/compare) */
const HERO_SCENES: SliderScene[] = [
  {
    id: "classic-chrome",
    label: "经典正片",
    beforeLabel: "Apple Log 原片",
    lutName: "Fujifilm Classic Chrome",
    synthetic: true,
    alt: "公路峡谷画面：左侧为 Apple Log 原片，右侧套用富士 Classic Chrome LUT",
  },
  {
    id: "velvia",
    label: "Velvia",
    beforeLabel: "Apple Log 原片",
    lutName: "Fujifilm Velvia",
    synthetic: true,
    alt: "蓝天下手持摄影机：左侧为 Apple Log 原片，右侧套用富士 Velvia LUT",
  },
  {
    id: "iwai",
    label: "日系电影",
    beforeLabel: "Apple Log 原片",
    lutName: "Rec.709 还原 + Iwai Shunji 02",
    synthetic: true,
    alt: "户外手持场记板：左侧为 Apple Log 原片，右侧经 Rec.709 还原后套用岩井俊二日系电影色 LUT",
  },
  {
    id: "kodak-gold",
    label: "Gold 200",
    beforeLabel: "Apple Log 原片",
    lutName: "Rec.709 还原 + Kodak Gold 200",
    synthetic: true,
    alt: "演唱会彩带画面：左侧为 Apple Log 原片，右侧经 Rec.709 还原后套用 Kodak Gold 200 胶片 LUT",
  },
];

const stills = [
  { id: "coast", title: "落日海岸", colors: ["#163633","#536d68","#e29757","#ffcf8b","#bb351b"] },
  { id: "summer", title: "夏日列车", colors: ["#16352b","#48867b","#6dbada","#cadde6","#ffe7bf"] },
  { id: "night", title: "雨夜霓虹", colors: ["#071718","#004d46","#30a897","#f27445","#bf1410"] },
];

export function HeroBand({ onBuy, onWatch }: { onBuy: () => void; onWatch: () => void }) {
  const [index, setIndex] = useState(0);
  const still = stills[index];

  return (
    <>
      <section className="cinema" aria-label="LUTphone 风格示意">
        {stills.map(({ id }, i) => (
          <img key={id} src={`/stills/${id}.webp`} alt="" fetchPriority={i === 0 ? "high" : "low"}
            className={i === index ? "opacity-100" : "opacity-0"} />
        ))}
        <div className="container-edit relative z-10 flex grow flex-col">
          <div className="flex grow flex-col justify-center pt-16">
            <p className="flex items-center gap-3 font-mono text-xs tracking-[.18em]">
              <span className="h-px w-9 bg-[#ffda78]" /> IPHONE LUT COLLECTION
            </p>
            <h1>用 iPhone<br />拍出电影感</h1>
            <p className="text-[15px] text-white/90 md:text-lg">{TOTAL_LUT_COUNT} 款 LUT　·　一次购买，永久使用</p>
            <div className="mt-8 flex items-center gap-5 sm:gap-8 md:mt-10">
              <button className="buy-film" onClick={onBuy}>¥{PRICE} 解锁全库 <ArrowRight size={18} /></button>
              <button type="button" onClick={onWatch} aria-haspopup="dialog" className="flex cursor-pointer min-h-11 items-center gap-2 text-sm font-medium hover:text-[#ffdc86]">
                <Play size={16} fill="currentColor" /> 观看样片
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between pb-7 md:pb-10">
            <div className="flex items-center gap-2.5">
              <button className="film-arrow" aria-label="上一张" onClick={() => setIndex((index + stills.length - 1) % stills.length)}><ArrowLeft size={18} /></button>
              <button className="film-arrow" aria-label="下一张" onClick={() => setIndex((index + 1) % stills.length)}><ArrowRight size={18} /></button>
              <span className="film-count ml-1 flex items-center gap-2 font-mono text-sm sm:ml-3 sm:gap-3">0{index + 1}
                <span className="h-px w-8 bg-white/40 sm:w-24">
                  <span className="block h-px bg-white transition-all" style={{ width: `${(index + 1) * 100 / stills.length}%` }} />
                </span>
                <span className="text-white/75">0{stills.length}</span>
              </span>
            </div>
            <div aria-live="polite" className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="text-xs tracking-wide">{still.title} · 风格示意</span>
              <span className="flex overflow-hidden rounded-sm">{still.colors.map(color => <span key={color} className="size-4 md:size-6" style={{background: color}} />)}</span>
            </div>
          </div>
        </div>
      </section>
      <section id="compare" className="container-edit py-14 md:py-20">
        <BeforeAfterSlider scenes={HERO_SCENES} />
      </section>
    </>
  );
}
