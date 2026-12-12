import { Check, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";
import { ORIGINAL_PRICE, PRICE } from "@/lib/pricing";

/**
 * 价格区
 * 与其他章节统一: 白底 + 居中章节头 (eyebrow / display-md) + 整宽 rounded-lg 卡片。
 * 卡片左右分栏: 左侧价格与成交按钮 (首要), 右侧权益清单 (支撑)。
 * 单一全包套餐 (用户决策: 单一全包, 不分 SKU)。
 */
const INCLUDED = [
  { title: `全部 ${TOTAL_LUT_COUNT} 款 LUT`, desc: "校正、富士胶片、经典胶片、日系电影与实验色彩" },
  { title: ".cube 通用格式", desc: "剪映专业版、Blackmagic Camera、LumaFusion、DaVinci" },
  { title: "覆盖三类素材", desc: "iPhone Apple Log、Rec.709 普通视频、ProRAW 后期" },
  { title: "按需下载", desc: "完整包一次下好，也可按系列单独下载" },
  { title: "附赠水印素材", desc: "21 个相机与胶片品牌 PNG" },
  { title: "永久使用", desc: "一次付款，无订阅，后续更新免费" },
];

export function PricingBand({ onBuy }: { onBuy: () => void }) {
  const saved = (Number(ORIGINAL_PRICE) - Number(PRICE)).toFixed(0);

  return (
    <section id="pricing" className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-14">
          <p className="eyebrow mb-4">简单定价</p>
          <h2 className="text-display-md text-ink">一次购买，永久拥有</h2>
          <p className="text-title-md text-muted mt-4 leading-relaxed text-pretty">
            只有一个套餐，{LUT_COLLECTIONS.length} 个系列全部包含，不用纠结选哪个。
          </p>
        </div>

        <div className="border-hairline grid overflow-hidden rounded-lg border lg:grid-cols-[0.85fr_1.15fr]">
          {/* 左: 价格 + 成交 */}
          <div className="bg-surface-soft border-hairline flex flex-col border-b p-6 md:p-10 lg:border-r lg:border-b-0">
            <h3 className="text-title-lg text-ink">LUTphone 完整全库</h3>
            <p className="text-body-md text-muted mt-1">
              {TOTAL_LUT_COUNT} 款 LUT · {LUT_COLLECTIONS.length} 个系列
            </p>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="text-ink text-[52px] leading-none font-medium tracking-tight tabular-nums">
                ¥{PRICE}
              </span>
              <span className="text-muted text-base line-through">¥{ORIGINAL_PRICE}</span>
              <span className="bg-signature-cream text-ink rounded-sm px-2 py-0.5 text-xs font-medium">
                省 ¥{saved}
              </span>
            </div>
            <p className="text-body-md text-muted mt-3">一次性付款 · 无订阅</p>

            <div className="mt-8 lg:mt-auto lg:pt-10">
              <Button type="button" onClick={onBuy} size="lg" className="w-full">
                ¥{PRICE} 获取全库
              </Button>
              <p className="text-muted mt-3 text-center text-sm">支持微信 / 支付宝 · 购买后即时收到卡密</p>
            </div>
          </div>

          {/* 右: 权益清单 */}
          <div className="flex flex-col p-6 md:p-10">
            <p className="eyebrow">包含内容</p>
            <ul className="mt-5 mb-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="bg-success/10 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                    <Check className="text-success size-3.5" />
                  </span>
                  <span>
                    <span className="text-label-md text-ink block">{item.title}</span>
                    <span className="text-body-md text-muted mt-0.5 block leading-relaxed">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="border-hairline text-muted mt-auto flex items-start gap-2 border-t pt-5 text-xs leading-relaxed">
              <ShieldCheck className="mt-px size-4 shrink-0" aria-hidden />
              <span>
                数字商品解锁后不支持退款。购买前请确认你的 App 支持导入 .cube LUT，
                <a href="#faq" className="text-link underline-offset-4 hover:underline">
                  查看各 App 导入方式
                </a>
                。
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
