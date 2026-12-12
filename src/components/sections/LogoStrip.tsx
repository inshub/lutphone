import { Smartphone, Clapperboard } from "lucide-react";

/**
 * 兼容条 (DESIGN logo-strip)
 * 设备 / App 分两组, 避免 "Apple Log、Rec.709" 这类格式名混入设备列表;
 * 补充国内最常用的剪映专业版。
 */
const GROUPS = [
  {
    label: "拍摄设备",
    icon: Smartphone,
    items: ["iPhone 15 Pro 及以上 · Apple Log", "iPhone 16 系列 · ProRAW", "普通 iPhone 视频 · Rec.709"],
  },
  {
    label: "套用 App",
    icon: Clapperboard,
    items: ["剪映专业版", "Blackmagic Camera", "LumaFusion", "DaVinci Resolve", "Final Cut Pro"],
  },
];

export function LogoStrip() {
  return (
    <section className="border-hairline bg-canvas border-y" aria-label="兼容设备与软件">
      <div className="container-edit grid gap-5 py-6 md:grid-cols-2 md:gap-10 md:py-8">
        {GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.label} className="flex min-w-0 flex-col gap-2.5 md:flex-row md:items-center md:gap-5">
              <p className="eyebrow flex shrink-0 items-center gap-2">
                <Icon className="size-4" aria-hidden />
                {group.label}
              </p>
              {/* 移动端单行横滑 (原先折成 3~4 行, 高度过大) */}
              <ul className="scrollbar-none scroll-fade-x -mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:[mask-image:none]">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-hairline text-body shrink-0 rounded-sm border px-2.5 py-1 text-sm whitespace-nowrap"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
