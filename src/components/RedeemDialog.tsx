import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, ClipboardPaste, ExternalLink, Info, KeyRound, Loader2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BrandMark } from "@/components/layout/BrandMark";
import { recordEvent } from "@/lib/attribution";
import { isInAppBrowser } from "@/lib/env";
import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";
import { ORIGINAL_PRICE, PRICE } from "@/lib/pricing";
import { cn } from "@/lib/utils";

interface RedeemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  redeeming: boolean;
  error?: string | null;
  onClearError?: () => void;
  productUrl: string;
  onConfirm: (cardKey: string) => void;
}

/**
 * 卡密解锁弹窗 · 两步式
 * ① 去购买 (新标签页) -> ② 回来粘贴卡密
 * - 从购买页切回本页时自动聚焦输入框并提示
 * - "粘贴" 按钮直接读剪贴板 (被拒绝时退化为聚焦输入框)
 * - 错误就地显示在输入框下方
 */
export function RedeemDialog({
  open,
  onOpenChange,
  redeeming,
  error,
  onClearError,
  productUrl,
  onConfirm,
}: RedeemDialogProps) {
  const [cardKey, setCardKey] = useState("");
  const [wentToBuy, setWentToBuy] = useState(false);
  const [inApp, setInApp] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInApp(isInAppBrowser());
  }, []);

  // 用户从购买页切回: 聚焦输入框, 方便直接粘贴
  useEffect(() => {
    if (!open || !wentToBuy) return;
    const onVisible = () => {
      if (document.visibilityState === "visible") inputRef.current?.focus();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [open, wentToBuy]);

  const updateKey = (value: string) => {
    setCardKey(value.toUpperCase());
    if (error) onClearError?.();
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.trim()) updateKey(text.trim());
    } catch {
      // 权限被拒或不支持: 交给系统长按粘贴
    }
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm(cardKey);
  };

  const step2Active = wentToBuy || cardKey.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>解锁全库</DialogTitle>
          <DialogDescription>
            付款后回到此页，粘贴卡密即可下载。
          </DialogDescription>
        </DialogHeader>

        {/* 商品信息 */}
        <div className="bg-surface-soft border-hairline flex items-center gap-4 rounded-md border p-4">
          <BrandMark className="hidden size-14 shrink-0 sm:block" />
          <div className="min-w-0 flex-1">
            <strong className="text-label-md text-ink block">LUTphone 全库</strong>
            <p className="text-muted mt-0.5 text-sm">
              {TOTAL_LUT_COUNT} 款 LUT · {LUT_COLLECTIONS.length} 个系列 · 永久使用
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-ink text-xl font-medium tabular-nums">¥{PRICE}</p>
            <p className="text-muted text-xs line-through">¥{ORIGINAL_PRICE}</p>
          </div>
        </div>

        <ol className="space-y-5">
          {/* Step 1 */}
          <li className="flex gap-3">
            <StepDot n={1} done={wentToBuy} />
            <div className="min-w-0 flex-1">
              <p className="text-label-md text-ink">购买卡密</p>
              <a
                href={productUrl}
                onClick={() => {
                  recordEvent("purchase_click");
                  setWentToBuy(true);
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#171610] bg-[#ffdb85] hover:bg-[#ffe6ab] border-transparent mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full border px-2 text-base font-medium transition-colors"
              >
                微信支付 · ¥{PRICE}
                <ExternalLink className="size-4" />
              </a>
              {wentToBuy && (
                <p className="text-muted mt-2 text-sm">已在新页面打开。付款后复制卡密，回到这里粘贴。</p>
              )}
            </div>
          </li>

          {/* Step 2 */}
          <li className="flex gap-3">
            <StepDot n={2} active={step2Active} />
            <form className="min-w-0 flex-1" onSubmit={handleSubmit} noValidate>
              <label className="text-label-md text-ink" htmlFor="cardKey">
                粘贴卡密解锁
              </label>
              <div className="relative mt-2">
                <KeyRound className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <input
                  ref={inputRef}
                  id="cardKey"
                  value={cardKey}
                  onChange={(event) => updateKey(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "cardKey-error" : undefined}
                  className={cn(
                    "placeholder:text-muted/70 text-ink h-12 w-full rounded-sm border bg-canvas py-3 pr-20 pl-9 font-mono text-base tracking-wide shadow-xs outline-none transition-[color,box-shadow] focus:ring-[3px]",
                    error
                      ? "border-destructive focus:ring-destructive/20"
                      : "border-hairline focus:border-info-border focus:ring-info-border/50",
                  )}
                  placeholder="LUT-XXXX-XXXX"
                  autoComplete="one-time-code"
                  autoCapitalize="characters"
                  spellCheck={false}
                  enterKeyHint="done"
                />
                <button
                  type="button"
                  onClick={pasteFromClipboard}
                  className="text-ink hover:bg-surface-soft absolute top-1/2 right-1.5 flex h-9 -translate-y-1/2 cursor-pointer items-center gap-1 rounded-sm px-2.5 text-sm font-medium"
                >
                  <ClipboardPaste className="size-4" />
                  粘贴
                </button>
              </div>
              {error && (
                <p id="cardKey-error" role="alert" className="text-destructive mt-2 flex items-start gap-1.5 text-sm">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={redeeming || !cardKey.trim()}
                className="bg-primary text-on-primary hover:bg-primary/88 mt-3 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base font-medium shadow-sm transition-all enabled:active:scale-[0.98] enabled:active:bg-primary-active disabled:cursor-not-allowed disabled:opacity-40"
              >
                {redeeming ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    解锁中…
                  </>
                ) : (
                  "解锁全部下载"
                )}
              </button>
            </form>
          </li>
        </ol>

        <div className="bg-surface-soft text-muted flex gap-2 rounded-md p-3 text-xs leading-relaxed">
          <Info className="mt-px size-4 shrink-0" />
          <p>
            {inApp
              ? "检测到你在 App 内置浏览器中：解锁后请点右上角「···」选择在浏览器打开再下载，否则 zip 可能无法保存。"
              : "解锁状态保存在当前浏览器。换设备或清除浏览数据后，重新输入同一卡密即可。"}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function StepDot({ n, done, active }: { n: number; done?: boolean; active?: boolean }) {
  return (
    <span
      className={cn(
        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums",
        done || active ? "bg-primary text-on-primary" : "bg-surface-soft text-muted border-hairline border",
      )}
      aria-hidden
    >
      {done ? "✓" : n}
    </span>
  );
}
