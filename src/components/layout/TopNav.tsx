import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/layout/BrandMark";
import { PRICE } from "@/lib/pricing";

type NavLink =
  | { type: "anchor"; href: string; label: string }
  | { type: "route"; to: string; label: string };

const NAV_LINKS: NavLink[] = [
  { type: "anchor", href: "/#filters", label: "滤镜" },
  { type: "route", to: "/blackmagic-camera-lut-guide/", label: "教程" },
  { type: "anchor", href: "/#pricing", label: "价格" },
  { type: "anchor", href: "/#faq", label: "常见问题" },
];

/**
 * 顶部导航 (DESIGN top-nav)
 * 64px 白色固定栏, wordmark 左, 菜单居中, CTA 右。
 * 移动端 < 768px 收为汉堡, 展开为全屏 sheet。
 */
export function TopNav({ onBuy }: { onBuy: () => void }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // 已在首页时点 Logo: 路由不变不会有反馈, 改为平滑回到顶部
  const onBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname === "/" && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 菜单打开时锁滚动 + Esc 关闭
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="bg-canvas/92 border-hairline sticky top-0 z-40 border-b backdrop-blur-md">
      <nav className="container-edit flex h-16 items-center justify-between">
        {/* wordmark */}
        <Link
          to="/"
          onClick={onBrandClick}
          aria-label="LUTphone 首页"
          className="text-ink -ml-1.5 flex items-center gap-2 rounded-md px-1.5 py-1 font-semibold tracking-tight transition-opacity hover:opacity-75"
        >
          <BrandMark />
          <span className="text-title-sm">LUTphone</span>
        </Link>

        {/* 桌面菜单 */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            link.type === "route" ? (
              <Link
                key={link.to}
                to={link.to}
                className="text-body-md text-body hover:text-ink transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-body-md text-body hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            )
          ))}
        </div>

        {/* 桌面 CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/download/"
            className="text-ink border-hairline bg-canvas hover:border-ink/30 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors"
          >
            我的下载
          </Link>
          <button
            type="button"
            onClick={onBuy}
            className="bg-primary text-on-primary hover:bg-primary/88 cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium shadow-sm transition-all active:bg-primary-active active:scale-[0.98]"
          >
            ¥{PRICE} 购买
          </button>
        </div>

        {/* 移动端汉堡 */}
        <button
          type="button"
          className="border-hairline bg-canvas/85 text-ink flex size-11 items-center justify-center rounded-lg border transition active:scale-[0.96] active:bg-surface-soft md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* 移动端遮罩 + 菜单面板 */}
      <div
        className={cn(
          "fixed inset-0 top-16 z-30 bg-ink/38 backdrop-blur-[2px] transition-opacity duration-200 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        className={cn(
          "fixed inset-x-3 top-20 z-40 flex max-h-[calc(100svh-5.75rem)] origin-top flex-col overflow-hidden rounded-lg border border-white/70 bg-canvas/94 shadow-[0_22px_70px_rgba(24,29,38,0.22)] backdrop-blur-xl transition-all duration-200 md:hidden",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
        )}
      >
        <div className="bg-signature-cream/65 border-hairline flex items-center justify-between border-b px-5 py-4">
          <span className="text-caption text-muted">菜单</span>
          <button
            type="button"
            className="text-ink flex size-10 items-center justify-center rounded-lg bg-canvas/70 active:scale-[0.96]"
            onClick={() => setOpen(false)}
            aria-label="关闭菜单"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-col px-5 py-3">
          {NAV_LINKS.map((link) => (
            link.type === "route" ? (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="text-title-md text-ink border-hairline flex min-h-14 items-center border-b"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-title-md text-ink border-hairline flex min-h-14 items-center border-b"
              >
                {link.label}
              </a>
            )
          ))}
          <Link
            to="/download/"
            onClick={() => setOpen(false)}
            className="text-title-md text-ink border-hairline flex min-h-14 items-center border-b"
          >
            我的下载
          </Link>
        </div>

        <div className="bg-surface-soft/85 border-hairline border-t p-5">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onBuy();
            }}
            className="bg-primary text-on-primary flex min-h-12 w-full items-center justify-center rounded-lg px-5 py-3 text-base font-medium transition active:scale-[0.98] active:bg-primary-active"
          >
            ¥{PRICE} 获取全库
          </button>
        </div>
      </div>
    </header>
  );
}
