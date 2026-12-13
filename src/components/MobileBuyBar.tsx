import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { ORIGINAL_PRICE, PRICE } from "@/lib/pricing";
import { TOTAL_LUT_COUNT } from "@/lib/luts";

/**
 * 移动端底部购买栏
 * 滚过首屏后出现; 价格区或页脚进入视口时隐藏, 避免与页内 CTA 重复。
 */
export function MobileBuyBar({ onBuy }: { onBuy: () => void }) {
  const [pastHero, setPastHero] = useState(false);
  const [suppressed, setSuppressed] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = ["pricing", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setSuppressed(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const show = pastHero && !suppressed;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-canvas/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(24,29,38,0.08)] backdrop-blur-md transition-transform duration-300 md:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-ink text-base font-medium">
            ¥{PRICE}
            <span className="text-muted ml-1.5 text-xs line-through">¥{ORIGINAL_PRICE}</span>
          </p>
          <p className="text-muted truncate text-xs">{TOTAL_LUT_COUNT} 款 LUT · 永久使用</p>
        </div>
        <button
          type="button"
          onClick={onBuy}
          tabIndex={show ? 0 : -1}
          className="bg-primary text-on-primary min-h-11 shrink-0 rounded-full px-6 text-sm font-medium active:scale-[0.98] active:bg-primary-active"
        >
          获取全库
        </button>
      </div>
    </div>
  );
}
