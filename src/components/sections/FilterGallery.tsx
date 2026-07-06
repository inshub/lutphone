import { useMemo, useRef, useState } from "react";

import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";

/**
 * 系列画廊 (DESIGN demo-grid-card)
 * 首页展示系列，不平铺全部 58 个 LUT，降低选择压力。
 */
export function FilterGallery({ onBuy }: { onBuy: () => void }) {
  const [selectedId, setSelectedId] = useState("fujifilm-applelog");
  const detailRef = useRef<HTMLDivElement>(null);
  const selected = useMemo(
    () => LUT_COLLECTIONS.find((item) => item.id === selectedId) || LUT_COLLECTIONS[0],
    [selectedId],
  );

  const selectCollection = (id: string) => {
    setSelectedId(id);
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 0);
  };

  return (
    <section id="filters" className="section-pad bg-canvas">
      <div className="container-edit">
        {/* 章节头 */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-caption text-muted mb-4 uppercase tracking-wider">
            {TOTAL_LUT_COUNT} 款 LUT · 6 个创作系列
          </p>
          <h2 className="text-display-md text-ink">不止 Fujifilm，一套完整的手机影像调色库</h2>
          <p className="text-title-md text-muted mt-4 leading-relaxed">
            按使用场景分组：先校正 Apple Log，再选择富士、Kodak、Agfa、Polaroid 或日系电影风格。
          </p>
        </div>

        {/* 画廊网格 */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LUT_COLLECTIONS.map((lut, idx) => (
            <div
              key={lut.id}
              role="button"
              tabIndex={0}
              onClick={() => selectCollection(lut.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  selectCollection(lut.id);
                }
              }}
              className={[
                "bg-canvas border-hairline group block w-full overflow-hidden rounded-md border text-left transition-all",
                selected.id === lut.id ? "border-ink shadow-sm ring-2 ring-ink/10" : "hover:border-ink/30",
                // 故意错落高度: 偶数项下移制造节奏 (DESIGN: uneven heights)
                idx === 1 || idx === 4 ? "lg:mt-8" : "",
                idx === 2 || idx === 5 ? "lg:mt-4" : "",
              ].join(" ")}
              aria-pressed={selected.id === lut.id}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-soft leading-none">
                <img
                  src={lut.imageUrl}
                  alt={lut.imageAlt}
                  className="absolute inset-0 block h-full w-full scale-[1.12] object-cover object-center transition-transform duration-500 group-hover:scale-[1.16]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1.5"
                  style={{ background: lut.swatch }}
                  aria-hidden
                />
                {selected.id === lut.id && (
                  <span className="bg-canvas text-ink absolute top-3 left-3 rounded-sm px-2 py-1 text-xs font-medium">
                    当前系列
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-caption text-muted uppercase tracking-wider">
                  {lut.nameEn}
                </p>
                <h3 className="text-title-sm text-ink mt-1">{lut.nameZh}</h3>
                <p className="text-body-md text-muted mt-2 leading-relaxed">
                  {lut.taglineZh}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {lut.highlights.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="bg-surface-soft text-body-md text-muted rounded-sm px-2 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-caption text-ink mt-4">{lut.count} 款 LUT</p>
              </div>
            </div>
          ))}
        </div>

        {/* 系列详情 */}
        <div ref={detailRef} className="border-hairline bg-surface-soft mt-12 rounded-lg border p-4 md:p-6">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="bg-canvas border-hairline overflow-hidden rounded-md border">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-soft">
                <img
                  src={selected.imageUrl}
                  alt={selected.imageAlt}
                  className="block h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1.5"
                  style={{ background: selected.swatch }}
                  aria-hidden
                />
              </div>
              <div className="p-5">
                <p className="text-caption text-muted uppercase tracking-wider">当前选中</p>
                <h3 className="text-title-lg text-ink mt-1">{selected.nameZh}</h3>
                <p className="text-body-md text-muted mt-2 leading-relaxed">
                  {selected.count} 款 LUT · {selected.taglineZh}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selected.highlights.map((item) => (
                    <span
                      key={item}
                      className="bg-surface-soft text-body-md text-muted rounded-sm px-2.5 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-caption text-muted uppercase tracking-wider">
                    {selected.nameEn}
                  </p>
                  <h3 className="text-display-md text-ink mt-1">系列内 LUT 清单</h3>
                </div>
                <p className="text-caption text-ink">{selected.count} 款 LUT</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {selected.items.map((item) => (
                  <div key={item.id} className="bg-canvas border-hairline rounded-md border p-4">
                    <p className="text-caption text-muted uppercase tracking-wider">
                      {item.nameEn}
                    </p>
                    <h4 className="text-title-sm text-ink mt-1">{item.nameZh}</h4>
                    <p className="text-body-md text-muted mt-2 leading-relaxed">
                      {item.taglineZh}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-body-md text-muted mb-4">
            全部 {TOTAL_LUT_COUNT} 款 · 一次性解锁 · 永久使用
          </p>
          <button
            type="button"
            onClick={onBuy}
            className="bg-primary text-on-primary rounded-lg px-8 py-4 text-base font-medium shadow-sm transition-all active:bg-primary-active active:scale-[0.98]"
          >
            立即获取 LUT 全库
          </button>
        </div>
      </div>
    </section>
  );
}
