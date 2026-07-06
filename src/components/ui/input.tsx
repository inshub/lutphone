import * as React from "react";

import { cn } from "@/lib/utils";

// DESIGN text-input: 白底, 墨黑字, rounded-sm(6), 12×16 padding, 44px 高, 1px hairline 描边
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "placeholder:text-muted selection:bg-primary selection:text-on-primary border-hairline text-ink flex h-11 w-full min-w-0 rounded-sm border bg-canvas px-4 py-3 text-sm shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-info-border focus-visible:ring-info-border/50 focus-visible:ring-[3px]",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
