import { useCallback, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { ChevronsLeftRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface SliderScene {
  /** public/compare/{id}-{before|after}-{1600|960}.webp */
  id: string;
  /** 场景切换按钮文字 */
  label: string;
  /** 原片角标, 如 "Apple Log 原片" */
  beforeLabel: string;
  /** 成片角标 = 实际使用的 LUT 名 */
  lutName: string;
  /** 原片是否由普通照片换算 (需标注示意) */
  synthetic: boolean;
  alt: string;
}

const srcOf = (id: string, side: "before" | "after") => ({
  src: `/compare/${id}-${side}-1600.webp`,
  srcSet: `/compare/${id}-${side}-960.webp 960w, /compare/${id}-${side}-1600.webp 1600w`,
});

/**
 * 原片 / 成片 前后对比滑块
 * ------------------------------------------------------------------
 * 成片均为 LUTphone 实际 .cube 的输出 (scripts 外离线渲染, 见 public/compare)。
 * Apple Log 场景的原片由普通照片按 Apple Log 白皮书曲线换算 (synthetic), 画面内标注。
 * 拿到实拍 Log 素材后, 覆盖同名 webp 并把 synthetic 设为 false 即可。
 *
 * 交互: 指针拖拽 (鼠标/触摸), 点击任意处跳转, 键盘 ← → / Home / End;
 * 对屏幕阅读器暴露为 role="slider"。
 */
export function BeforeAfterSlider({
  scenes,
  className,
}: {
  scenes: SliderScene[];
  className?: string;
}) {
  const [sceneId, setSceneId] = useState(scenes[0].id);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const scene = scenes.find((s) => s.id === sceneId) || scenes[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) updateFromClientX(event.clientX);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (event.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (event.key === "Home") setPos(0);
    else if (event.key === "End") setPos(100);
    else return;
    event.preventDefault();
  };

  const imgProps = {
    sizes: "(min-width: 1280px) 1184px, 100vw",
    width: 1600,
    height: 900,
    draggable: false,
  } as const;

  return (
    <div className={className}>
      <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="film-label">Before / After</p>
          <h2>调色前后</h2>
          <p className="mt-2 text-sm text-muted">左右拖动，查看色彩变化</p>
        </div>
        <div role="group" aria-label="切换对比场景" className="grid grid-cols-4 gap-2 md:gap-4">
          {scenes.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === scene.id}
              onClick={() => { setSceneId(item.id); setPos(50); }}
              className="group cursor-pointer text-xs text-muted aria-pressed:font-semibold aria-pressed:text-primary md:w-32">
              <img src={`/compare/${item.id}-after-960.webp`} alt="" loading="lazy"
                className="mb-2 h-12 w-full rounded-sm object-cover opacity-70 transition-opacity group-hover:opacity-100 group-aria-pressed:opacity-100 group-aria-pressed:ring-2 group-aria-pressed:ring-primary group-aria-pressed:ring-offset-canvas group-aria-pressed:ring-offset-2 md:h-16" />
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={frameRef}
        className={cn(
          "relative aspect-[4/3] touch-pan-y overflow-hidden rounded-lg border border-hairline bg-surface-dark shadow-sm select-none sm:aspect-[2/1]",
          dragging ? "cursor-grabbing" : "cursor-ew-resize",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        {/* After: 实际 LUT 输出 */}
        <img
          key={`${scene.id}-after`}
          {...imgProps}
          {...srcOf(scene.id, "after")}
          alt={scene.alt}
          loading="lazy"
          className="absolute inset-0 block h-full w-full object-cover"
        />
        {/* Before: 原片, 按滑块位置裁切 */}
        <img
          key={`${scene.id}-before`}
          {...imgProps}
          {...srcOf(scene.id, "before")}
          alt=""
          loading="lazy"
          aria-hidden
          className="absolute inset-0 block h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />

        {/* 标签 */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-sm bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {scene.beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-sm bg-primary px-2 py-1 text-xs font-medium text-on-primary">
          {/* 链式 LUT ("A + B") 在小屏只显示最终风格, 避免与左侧角标相撞 */}
          {scene.lutName.includes(" + ") ? (
            <>
              <span className="hidden sm:inline">{scene.lutName.split(" + ")[0]} + </span>
              {scene.lutName.split(" + ").slice(1).join(" + ")}
            </>
          ) : (
            scene.lutName
          )}
        </span>

        {/* 分割线 + 把手 */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ left: `${pos}%` }}
        />
        <div
          role="slider"
          tabIndex={0}
          aria-label="拖动对比 Log 原片与套用 LUT 后的效果"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`原片占 ${Math.round(pos)}%`}
          onKeyDown={onKeyDown}
          className={cn(
            "absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg transition-transform",
            dragging && "scale-110",
          )}
          style={{ left: `${pos}%` }}
        >
          <ChevronsLeftRight className="size-5" />
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        {scene.synthetic ? "原片由照片模拟 Apple Log · 成片为 LUT 实际输出" : "成片为 LUT 实际输出"}
      </p>
    </div>
  );
}
