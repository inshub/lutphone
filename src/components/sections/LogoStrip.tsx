import { COMPATIBLE_DEVICES } from "@/lib/luts";

/**
 * 设备兼容 logo 条 (DESIGN logo-strip)
 * 白色表面, 设备/软件名以 muted 色横排展示, 桌面 6 个移动端换行。
 */
export function LogoStrip() {
  return (
    <section className="border-hairline bg-canvas border-y">
      <div className="container-edit py-8">
        <p className="text-caption text-muted mb-6 text-center uppercase tracking-wider">
          兼容设备与软件
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {COMPATIBLE_DEVICES.map((device) => (
            <span
              key={device}
              className="text-label-md text-muted font-medium tracking-tight"
            >
              {device}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
