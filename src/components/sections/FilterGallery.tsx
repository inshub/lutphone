import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";
import { unsplashSrcSet } from "@/lib/image";
import { PRICE } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/**
 * 系列浏览 · 主从 (master-detail) Tab 布局
 * ------------------------------------------------------------------
 * 桌面: 左侧紧凑系列列表 + 右侧详情, 选中后原地切换, 无页面跳动。
 * 移动: 顶部横滑标签 + 下方详情。
 * 遵循 WAI-ARIA Tabs: ←→/↑↓ 切换, Home/End 首尾, 只有当前 tab 可 Tab 聚焦。
 */
export function FilterGallery({ onBuy }: { onBuy: () => void }) {
  const [selectedId, setSelectedId] = useState("fujifilm-applelog");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tablistRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const selectedIndex = Math.max(0, LUT_COLLECTIONS.findIndex((c) => c.id === selectedId));
  const selected = LUT_COLLECTIONS[selectedIndex];
  // 系列内 LUT 较多时 (经典胶片 23 款) 默认折叠, 切换系列自动收起
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const PREVIEW_COUNT = 8;
  const MOBILE_PREVIEW_COUNT = 4;
  const expanded = expandedId === selected.id || selected.items.length <= PREVIEW_COUNT;
  const visibleItems = expanded ? selected.items : selected.items.slice(0, PREVIEW_COUNT);

  // 移动端横滑标签: 让选中项完整露出 (只滚动标签条本身, 不带动页面)
  useEffect(() => {
    const list = tablistRef.current;
    const tab = tabRefs.current[selectedId];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const left = tab.offsetLeft - list.offsetLeft;
    const right = left + tab.offsetWidth;
    if (left < list.scrollLeft + 24 || right > list.scrollLeft + list.clientWidth - 24) {
      list.scrollTo({ left: Math.max(0, left - 24), behavior: "smooth" });
    }
  }, [selectedId]);

  const select = (index: number, focus = false) => {
    const next = LUT_COLLECTIONS[(index + LUT_COLLECTIONS.length) % LUT_COLLECTIONS.length];
    setSelectedId(next.id);
    if (focus) {
      const el = tabRefs.current[next.id];
      el?.focus({ preventScroll: true });
    }
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyMap: Record<string, number> = {
      ArrowRight: selectedIndex + 1,
      ArrowDown: selectedIndex + 1,
      ArrowLeft: selectedIndex - 1,
      ArrowUp: selectedIndex - 1,
      Home: 0,
      End: LUT_COLLECTIONS.length - 1,
    };
    if (!(event.key in keyMap)) return;
    event.preventDefault();
    select(keyMap[event.key], true);
  };

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;
  const wideImage = selected.imageUrl.replace("w=900&h=1200", "w=1400&h=600");

  return (
    <section id="filters" className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-14">
          <p className="eyebrow mb-4">
            {TOTAL_LUT_COUNT} 款 LUT · {LUT_COLLECTIONS.length} 个创作系列
          </p>
          <h2 className="text-display-md text-ink">
            不止 Fujifilm，
            <br className="md:hidden" />
            一套完整的手机影像调色库
          </h2>
          <p className="text-title-md text-muted mt-4 leading-relaxed text-pretty">
            按使用场景分组：先校正 Apple Log，再选择富士、Kodak、Agfa、Polaroid 或日系电影风格。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[360px_1fr] lg:items-start lg:gap-8">
          {/* 系列列表 (tabs) */}
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="LUT 系列"
            className="scrollbar-none scroll-fade-x -mx-6 flex snap-x scroll-px-6 gap-2 overflow-x-auto px-6 pb-1 lg:[mask-image:none] lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {LUT_COLLECTIONS.map((lut) => {
              const active = lut.id === selected.id;
              return (
                <button
                  key={lut.id}
                  ref={(el) => {
                    tabRefs.current[lut.id] = el;
                  }}
                  id={tabId(lut.id)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={panelId}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedId(lut.id)}
                  onKeyDown={onTabKeyDown}
                  className={cn(
                    "group relative flex min-h-11 shrink-0 snap-start cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors lg:w-full lg:py-3",
                    active
                      ? "border-ink bg-ink text-on-dark lg:border-hairline lg:bg-surface-soft lg:text-ink"
                      : "border-hairline text-body hover:border-ink/30 lg:border-transparent lg:hover:border-hairline lg:hover:bg-surface-soft/60",
                  )}
                >
                  {/* 桌面: 选中指示条 (取系列色) */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-3 left-0 hidden w-1 rounded-full transition-opacity lg:block",
                      active ? "opacity-100" : "opacity-0",
                    )}
                    style={{ background: lut.swatch }}
                  />
                  <img
                    src={lut.imageUrl}
                    srcSet={unsplashSrcSet(lut.imageUrl, [120, 240])}
                    sizes="56px"
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="hidden size-14 shrink-0 rounded-sm object-cover lg:ml-2 lg:block"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium lg:text-base">{lut.nameZh}</span>
                    <span className="text-muted hidden truncate text-xs lg:block">{lut.nameEn}</span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-sm px-1.5 py-0.5 text-xs tabular-nums lg:text-muted",
                      active ? "bg-white/15 lg:bg-canvas" : "bg-surface-soft lg:bg-transparent",
                    )}
                  >
                    {lut.count} 款
                  </span>
                </button>
              );
            })}
          </div>

          {/* 详情 (tabpanel) */}
          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId(selected.id)}
            className="border-hairline overflow-hidden rounded-lg border"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-surface-soft sm:aspect-[21/9]">
              <img
                key={selected.id}
                src={wideImage}
                srcSet={unsplashSrcSet(wideImage, [640, 960, 1400])}
                sizes="(min-width: 1024px) 860px, 100vw"
                alt={selected.imageAlt}
                width={1400}
                height={600}
                loading="lazy"
                decoding="async"
                className="animate-in fade-in block h-full w-full object-cover duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: selected.swatch }} aria-hidden />
            </div>

            <div className="p-5 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-caption text-muted uppercase tracking-wider">
                    {selected.nameEn}
                    <span className="normal-case sm:hidden"> · {selected.count} 款</span>
                  </p>
                  <h3 className="text-title-lg text-ink mt-1">{selected.nameZh}</h3>
                  <p className="text-body-md text-muted mt-1.5 max-w-xl leading-relaxed text-pretty">{selected.taglineZh}</p>
                </div>
                <p className="hidden shrink-0 text-right sm:block">
                  <span className="text-pricing-section text-ink block tabular-nums">{selected.count}</span>
                  <span className="text-muted text-xs">款 LUT</span>
                </p>
              </div>

              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {visibleItems.map((item, idx) => (
                  <li
                    key={item.id}
                    // 手机单列时折叠态只露 4 款, 免得一屏全是列表
                    className={cn("border-hairline border-t py-4", !expanded && idx >= MOBILE_PREVIEW_COUNT && "max-sm:hidden")}
                  >
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="text-label-md text-ink">{item.nameZh}</span>
                      <span className="text-muted truncate text-xs">{item.nameEn}</span>
                    </p>
                    <p className="text-body-md text-muted mt-1 leading-relaxed">{item.taglineZh}</p>
                  </li>
                ))}
              </ul>
              {!expanded && (
                <button
                  type="button"
                  onClick={() => setExpandedId(selected.id)}
                  className="border-hairline text-ink hover:bg-surface-soft mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border text-sm font-medium transition-colors"
                >
                  展开全部 {selected.items.length} 款
                  <ChevronDown className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center md:mt-14">
          <p className="text-body-md text-muted mb-4">
            全部 {TOTAL_LUT_COUNT} 款 · {LUT_COLLECTIONS.length} 个系列 · 一次解锁永久使用
          </p>
          <Button type="button" onClick={onBuy} size="lg">
            ¥{PRICE} 获取全库
          </Button>
        </div>
      </div>
    </section>
  );
}
