import { useState } from "react";
import type { FormEvent } from "react";
import { ExternalLink, KeyRound, Loader2, Package } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { recordEvent } from "@/lib/attribution";

interface RedeemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  redeeming: boolean;
  productUrl: string;
  onConfirm: (cardKey: string) => void;
}

/**
 * 静态卡密解锁弹窗
 * 结构: 商品信息卡 -> 前往购买按钮 -> 卡密输入框 -> 解锁按钮
 */
export function RedeemDialog({
  open,
  onOpenChange,
  redeeming,
  productUrl,
  onConfirm,
}: RedeemDialogProps) {
  const [cardKey, setCardKey] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm(cardKey);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <p className="text-caption text-muted uppercase tracking-[0.18em]">
            卡密解锁
          </p>
          <DialogTitle>购买卡密后解锁全部 LUTs</DialogTitle>
          <DialogDescription className="sr-only">
            前往商品页购买卡密，回到本页输入卡密以解锁 58 款 LUT 全库下载。
          </DialogDescription>
        </DialogHeader>

        {/* 商品信息卡 */}
        <div className="bg-surface-soft border-hairline flex items-center gap-4 rounded-md border p-4">
          <div className="bg-canvas border-hairline grid size-20 shrink-0 place-items-center rounded-md border">
            <Package className="text-primary size-10" />
          </div>
          <div className="min-w-0">
            <strong className="text-label-md text-ink block">LUTphone 完整全库</strong>
            <p className="text-body-md text-muted mt-1 leading-relaxed">
              58 款 LUT · 6 个系列 · 本机解锁 · 永久使用
            </p>
          </div>
        </div>

        {/* 前往购买 */}
        <a
          href={productUrl}
          onClick={() => recordEvent("purchase_click")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink border-hairline bg-canvas hover:border-ink/30 flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-base font-medium transition-colors"
        >
          <ExternalLink className="size-4" />
          前往购买卡密
        </a>

        {/* 卡密输入表单 */}
        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-label-md text-ink" htmlFor="cardKey">
              已购买卡密
            </label>
            <div className="relative">
              <KeyRound className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
              <input
                id="cardKey"
                value={cardKey}
                onChange={(event) => setCardKey(event.target.value)}
                className="border-hairline placeholder:text-muted text-ink focus:border-info-border focus:ring-info-border/50 selection:bg-primary selection:text-on-primary h-11 w-full rounded-sm border bg-canvas py-3 pr-4 pl-9 text-sm shadow-xs outline-none transition-[color,box-shadow] focus:ring-[3px]"
                placeholder="粘贴卡密，如 LUT-XXXX-XXXX"
                autoComplete="one-time-code"
                autoCapitalize="characters"
                spellCheck={false}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={redeeming}
            className="bg-primary text-on-primary flex w-full items-center justify-center gap-2 rounded-lg px-6 py-4 text-base font-medium shadow-sm transition-all enabled:active:bg-primary-active enabled:active:scale-[0.98] disabled:opacity-50"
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

        <p className="text-body-md text-muted leading-relaxed">
          解锁状态会保存在本机浏览器，方便随时回来下载。静态站点不会联网校验卡密。
        </p>
      </DialogContent>
    </Dialog>
  );
}
