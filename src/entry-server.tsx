/**
 * 构建期预渲染入口 (仅 Node 端使用, 不进入浏览器包)
 * ------------------------------------------------------------------
 * scripts/prerender.js 调用 render(url) 把页面渲染成静态 HTML 写入 dist,
 * 让百度 / 微信 / 搜狗等不执行 JS 的爬虫也能读到完整正文。
 * 同时导出各页面的 JSON-LD 结构化数据, 数据源与页面组件共用, 避免两处维护。
 */
import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";

import App from "@/App";
import { FAQS } from "@/components/sections/FaqSection";
import { PROMO_VIDEO } from "@/components/sections/PromoVideo";
import { GUIDE_STEPS } from "@/pages/BlackmagicLutGuidePage";
import { TOTAL_LUT_COUNT } from "@/lib/luts";
import { PRICE } from "@/lib/pricing";

const SITE = "https://lut.inshub.cn";
const OG_IMAGE = `${SITE}/og-cover.jpg`;

export async function render(url: string): Promise<string> {
  // prerender 会等待所有 Suspense / lazy 页面就绪后再输出完整 HTML
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  return new Response(prelude).text();
}

const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "硅基Life工作室",
  url: "https://www.lifemap.ren/",
  email: "85727637@qq.com",
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "LUTphone",
  alternateName: "iPhone LUT 全库",
  url: `${SITE}/`,
  inLanguage: "zh-CN",
  publisher: { "@id": `${SITE}/#org` },
};

export function jsonLd(url: string): Record<string, unknown> {
  if (url === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        website,
        {
          "@type": "Product",
          "@id": `${SITE}/#product`,
          name: "LUTphone 完整 LUT 全库",
          description: `${TOTAL_LUT_COUNT} 款 iPhone 影像 .cube LUT：Apple Log 转 Rec.709 还原、富士胶片模拟、Kodak / Agfa / Polaroid 经典胶片与日系电影色。`,
          image: OG_IMAGE,
          brand: { "@type": "Brand", name: "LUTphone" },
          category: "调色 LUT / 数字素材",
          offers: {
            "@type": "Offer",
            price: Number(PRICE).toFixed(2),
            priceCurrency: "CNY",
            availability: "https://schema.org/InStock",
            url: `${SITE}/#pricing`,
            seller: { "@id": `${SITE}/#org` },
          },
        },
        {
          "@type": "VideoObject",
          "@id": `${SITE}/#video`,
          name: "LUTphone 宣传片：20 秒看懂 iPhone LUT 调色",
          description: "Apple Log 灰片经 LUTphone 还原、富士胶片模拟与日系电影色 LUT 调色后的效果演示。",
          thumbnailUrl: `${SITE}${PROMO_VIDEO.poster}`,
          contentUrl: `${SITE}${PROMO_VIDEO.src1080}`,
          uploadDate: "2026-12-12",
          duration: `PT${PROMO_VIDEO.duration}S`,
          inLanguage: "zh-CN",
          publisher: { "@id": `${SITE}/#org` },
        },
        {
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
      ],
    };
  }

  if (url === "/blackmagic-camera-lut-guide/") {
    const pageUrl = `${SITE}${url}`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        website,
        {
          "@type": "HowTo",
          name: "Blackmagic Camera 如何导入和使用 LUT",
          description:
            "在 iPhone / Android 的 Blackmagic Camera App 中导入 .cube LUT、用于拍摄监看，并开启“将 LUT 录制到片段”直接出片。",
          image: OG_IMAGE,
          inLanguage: "zh-CN",
          totalTime: "PT5M",
          tool: [{ "@type": "HowToTool", name: "Blackmagic Camera App" }],
          supply: [{ "@type": "HowToSupply", name: ".cube 格式 LUT 文件" }],
          step: GUIDE_STEPS.map((step, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: step.title,
            text: step.desc,
            url: `${pageUrl}#guide-steps`,
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "LUTphone", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Blackmagic Camera LUT 教程", item: pageUrl },
          ],
        },
      ],
    };
  }

  return {};
}
