import { Check } from "lucide-react";

/**
 * 价格区 (DESIGN pricing sub-system)
 * 独立子系统: Inter Display 字重 475 + 药丸按钮 (rounded-pill)。
 * 这是营销系统里唯一出现药丸形的地方 (DESIGN: "don't use pill outside pricing")。
 * 单一全包套餐 (用户决策: 单一全包, 不分 SKU)。
 */
const INCLUDED = [
  "全部 58 款 LUT：校正、胶片、日系电影与实验色彩",
  "完整包、系列包和单独素材目录，方便按工作流使用",
  ".cube 格式，适配 DaVinci / Premiere / Final Cut",
  "覆盖 iPhone Apple Log、Rec.709 普通素材和 ProRAW 后期",
  "永久使用，免费更新",
  "卡密本机解锁，站内随时下载",
];

export function PricingBand({ onBuy }: { onBuy: () => void }) {
  return (
    <section id="pricing" className="section-pad bg-surface-soft">
      <div className="container-edit">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-caption text-muted mb-4 uppercase tracking-wider">
            简单定价
          </p>
          {/* pricing-section 字体 (Inter Display 475) */}
          <h2 className="text-pricing-section text-ink">一次购买，永久拥有</h2>
        </div>

        {/* 单一全包套餐卡 (DESIGN pricing-tier-card-featured: surface-soft 背景) */}
        <div className="mx-auto max-w-xl">
          <div className="bg-canvas border-hairline rounded-md border p-8 md:p-10">
            {/* 套餐名 (pricing-card-title 字体) */}
            <div className="flex items-baseline justify-between">
              <h3 className="text-pricing-card-title text-pricing-ink">
                LUTphone 完整全库
              </h3>
              <span className="text-caption text-muted rounded-pill bg-surface-soft px-3 py-1">
                推荐
              </span>
            </div>

            {/* 价格块 (pricing-display 字体, 44.8px / 475) */}
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-pricing-display text-pricing-ink">¥9.9</span>
              <span className="text-body-md text-muted line-through">¥19.9</span>
            </div>
            <p className="text-body-md text-muted mt-2">一次性付款 · 无订阅</p>

            {/* 功能清单 */}
            <ul className="mt-8 space-y-4">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10">
                    <Check className="size-3.5 text-success" />
                  </span>
                  <span className="text-body-md text-body">{item}</span>
                </li>
              ))}
            </ul>

            {/* 药丸 CTA (DESIGN button-pricing-pill, 价格区专用) */}
            <button
              type="button"
              onClick={onBuy}
              className="bg-canvas text-pricing-ink border-hairline mt-8 w-full rounded-pill border px-6 py-4 text-base font-medium shadow-sm transition-all active:scale-[0.98]"
            >
              购买卡密解锁
            </button>

            <p className="text-body-md text-muted mt-4 text-center">
              支持微信/支付宝 · 购买后即时收到卡密
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
