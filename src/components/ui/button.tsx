import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/*
 * DESIGN.md 按钮规范:
 *   - primary  : 近黑实心 #181d26, 白字, rounded-lg(12), 16px×24px padding
 *   - secondary: 白底墨黑字 + 1px hairline 描边, 与 primary 成对出现
 *   - outline  : 同 secondary, 用于深色卡上的白按钮 (button-secondary-on-dark)
 *   - pricing  : 白底 + 药丸形(9999), 价格区专用子系统
 *   - legal    : link 蓝 + 2px 圆角, 系统/cookie 用
 * 主按钮每视口仅一个 (scarcity)。桌面端提供轻量 hover 反馈, 触屏以 active 为主。
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive cursor-pointer select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        // 近黑实心主 CTA (DESIGN button-primary)
        default:
          "bg-primary text-on-primary rounded-full px-6 py-3 text-base shadow-sm hover:bg-primary/88 active:bg-primary-active",
        // 白描边次要按钮 (DESIGN button-secondary)
        secondary:
          "bg-canvas text-ink rounded-full px-6 py-3 text-base border border-hairline shadow-xs hover:border-ink/30 hover:bg-surface-soft",
        // 深色卡上的白按钮 (DESIGN button-secondary-on-dark)
        outline:
          "bg-canvas text-ink rounded-full px-6 py-3 text-base border border-transparent shadow-xs hover:bg-canvas/90",
        // 价格区药丸按钮 (DESIGN button-pricing-pill)
        pricing:
          "bg-canvas text-pricing-ink rounded-pill px-6 py-3 text-base shadow-xs",
        // link 蓝小按钮 (DESIGN button-legal)
        legal:
          "bg-link text-on-primary rounded-xs px-2.5 py-2 text-[13.12px] font-semibold",
        // 文字链接 (DESIGN text-link)
        link: "text-link underline-offset-4",
        // ghost (轻量, 用于 nav 等)
        ghost: "text-ink hover:text-muted",
      },
      size: {
        default: "h-auto",
        sm: "px-4 py-2 text-sm",
        lg: "min-h-14 px-8 py-4 text-base",
        icon: "size-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
