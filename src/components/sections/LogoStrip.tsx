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
      <div className="container-edit grid gap-6 py-8 md:grid-cols-2 md:gap-10">
        {GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.label} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
              <p className="eyebrow flex shrink-0 items-center gap-2">
                <Icon className="size-4" aria-hidden />
                {group.label}
              </p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-hairline text-body rounded-sm border px-2.5 py-1 text-sm"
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
