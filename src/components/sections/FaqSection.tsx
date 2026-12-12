import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * FAQ (DESIGN feature-card-tabbed 风格)
 * 浅色 surface-soft 背景, accordion 问答列表。
 * 章节节奏: 价格 -> 白 FAQ (回落)。
 */
export interface FaqItem {
  q: string;
  a: string;
  /** 可选: 答案后附的站内链接 */
  link?: { to: string; label: string };
}

export const FAQS: FaqItem[] = [
  {
    q: "什么是 LUT？它能做什么？",
    a: "LUT（Look-Up Table，查找表）是一种色彩映射文件，能把画面从一个色彩空间转换到另一个。LUTphone 覆盖 Apple Log 还原、Rec.709 普通素材、富士胶片模拟、经典胶片库存和日系电影色。",
  },
  {
    q: "支持哪些设备和拍摄格式？",
    a: "支持 iPhone 15 Pro 及以上机型的 Apple Log 视频，以及 iPhone 16 系列的 ProRAW 照片。.cube 格式是行业通用标准，可在 DaVinci Resolve、Premiere Pro、Final Cut Pro、LumaFusion 等主流剪辑软件中使用。",
  },
  {
    q: "怎么导入到剪映、Blackmagic Camera 等 App？",
    a: "解压 zip 得到 .cube 文件后：剪映专业版在「调节 → LUT → 导入」；LumaFusion 在「特效 → 颜色 → LUT」导入后拖到片段；DaVinci Resolve 在调色页节点右键「LUT → 浏览」；Blackmagic Camera 可以拍摄时直接加载 LUT 监看或录进视频，步骤见图文教程。",
    link: { to: "/blackmagic-camera-lut-guide/", label: "Blackmagic Camera 导入 LUT 图文教程" },
  },
  {
    q: "卡密怎么使用？",
    a: "在第三方商品页完成支付后，你会收到一串卡密。回到本站点击「我的下载」，输入卡密即可在本机解锁完整全库、各系列包和素材包下载链接。",
  },
  {
    q: "解锁后去哪里下载？",
    a: "解锁成功后页面会直接显示下载区。你也可以随时访问本站「我的下载」入口，只要使用同一台设备的同一浏览器，下载令牌会保存在本地，无需再次输入卡密。",
  },
  {
    q: "可以退款吗？",
    a: "由于 LUT 属于可无限复制的数字商品，卡密一经解锁即不支持退款。请在解锁前确认你的设备、剪辑软件和素材格式支持 .cube LUT。",
  },
  {
    q: "这是官方合作产品吗？",
    a: "不是。本产品为硅基Life工作室独立整理和发布的数字 LUT 素材，页面中出现的 Apple、FUJIFILM、Kodak、Polaroid 等名称仅用于描述素材格式或色彩风格，相关商标归各自权利人所有。",
  },
  {
    q: "素材来源和侵权处理说明",
    a: "页面预览图、品牌名称及相关示意资源部分来自互联网公开资料，仅用于学习交流、效果展示和格式说明。如权利人认为相关内容存在侵权，请联系我们核实后及时删除或替换。",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
          <p className="eyebrow mb-4">常见问题</p>
          <h2 className="text-display-md text-ink">你可能想知道的</h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent forceMount>
                  {faq.a}
                  {faq.link && (
                    <Link
                      to={faq.link.to}
                      className="text-link mt-3 flex w-fit items-center gap-1 underline-offset-4 hover:underline"
                    >
                      {faq.link.label}
                      <ArrowRight className="size-4" />
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
