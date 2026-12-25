import { ArrowRight, Check } from "lucide-react";
import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";
import { ORIGINAL_PRICE, PRICE } from "@/lib/pricing";

const included = [
  `${LUT_COLLECTIONS.length} 个系列 · ${TOTAL_LUT_COUNT} 款 .cube LUT`,
  "Apple Log / Rec.709",
  "整包或分系列下载",
  "附赠 21 款品牌水印",
  "免费更新",
];

export function PricingBand({ onBuy }: { onBuy: () => void }) {
  return (
    <section id="pricing" className="film-offer text-white">
      <div className="container-edit grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="film-label">Full Access</p>
          <h2>一次购买，永久使用</h2>
          <div className="my-7 flex items-baseline gap-4">
            <strong className="text-5xl tracking-tight">¥{PRICE}</strong>
            <del className="text-white/65">¥{ORIGINAL_PRICE}</del>
          </div>
          <button type="button" className="buy-film" onClick={onBuy}>解锁全部 {TOTAL_LUT_COUNT} 款 <ArrowRight size={18} /></button>
          <p className="mt-4 text-sm text-white/75">仅支持微信支付 · 付款后获取卡密</p>
        </div>
        <div>
          <ul className="grid gap-4">
            {included.map(item => (
              <li key={item} className="flex items-center gap-3">
                <Check className="size-5 text-[#ffdb85]" aria-hidden />{item}
              </li>
            ))}
          </ul>
          <p className="mt-7 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/75">
            数字商品解锁后不支持退款。请先确认 App 支持 .cube 格式。
            <a href="#faq" className="text-white underline underline-offset-4">查看导入方式</a>
          </p>
        </div>
      </div>
    </section>
  );
}
