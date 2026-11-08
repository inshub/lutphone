import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Package,
} from "lucide-react";

import type { LutAssetItem } from "@/lib/types";
import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { RedeemDialog } from "@/components/RedeemDialog";
import { useRedemption } from "@/hooks/useRedemption";
import { DOWNLOAD_PACKAGES } from "@/lib/luts";
import { Button } from "@/components/ui/button";
import { isInAppBrowser } from "@/lib/env";
import { TOTAL_LUT_COUNT } from "@/lib/luts";

/**
 * 下载页 (/download)
 * 凭 localStorage 中的下载令牌拉取资产清单并渲染下载按钮。
 * 无令牌或令牌失效时, 引导用户输入卡密。
 */
export default function DownloadPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<LutAssetItem[]>([]);
  const [redeemedAt, setRedeemedAt] = useState<string | null>(null);
  /** missing: 本机从未解锁; expired: 令牌失效 */
  const [lockReason, setLockReason] = useState<"missing" | "expired" | null>(null);
  const [inApp, setInApp] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setInApp(isInAppBrowser());
  }, []);

  const redemption = useRedemption((res) => {
    setLockReason(null);
    setAssets(res.assets);
    setRedeemedAt(res.redeemedAt);
    setLoading(false);
    toast.success("已为你加载全部 LUTs 下载。");
  });
  const { loadAssets, token } = redemption;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!token) {
        setLockReason("missing");
        setLoading(false);
        return;
      }
      try {
        const res = await loadAssets();
        if (cancelled) return;
        if (!res) {
          setLockReason("expired");
          return;
        }
        setAssets(res.assets);
        setRedeemedAt(res.redeemedAt);
      } catch (err) {
        if (cancelled) return;
        console.warn("[download] load assets failed", err);
        setLockReason("expired");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadAssets, token]);

  const handleDownload = (asset: LutAssetItem) => {
    // 解锁后直接打开构建期加密清单里的下载链接。
    window.open(asset.url, "_blank", "noopener,noreferrer");
  };

  // 内置浏览器无法下载时的兜底: 复制链接到系统浏览器 / 电脑打开
  const handleCopy = async (asset: LutAssetItem) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset.id);
      toast.success("下载链接已复制，可粘贴到浏览器或电脑上打开。");
      window.setTimeout(() => setCopiedId((id) => (id === asset.id ? null : id)), 2000);
    } catch {
      toast.error("复制失败，请长按下载按钮或改用系统浏览器打开本页。");
    }
  };

  // swatch 查找 (从本地 LUTS 元数据取色块)
  const packageMetaOf = (id: string) =>
    DOWNLOAD_PACKAGES.find((item) => item.id === id);

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopNav onBuy={redemption.openRedeem} />

      <main className="flex-1">
        <div className="container-edit py-12 md:py-16">
          {/* 返回首页 */}
          <Button
            type="button"
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            className="px-0"
          >
            <ArrowLeft className="size-4" />
            返回首页
          </Button>

          {loading ? (
            <div className="mt-8 animate-pulse" aria-busy="true" aria-label="正在加载下载清单">
              <div className="bg-surface-soft h-40 rounded-lg" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-surface-soft h-80 rounded-md" />
                ))}
              </div>
            </div>
          ) : lockReason ? (
            /* 未解锁/令牌失效态 */
            <div className="mx-auto mt-12 max-w-md text-center">
              <div className="bg-surface-soft border-hairline mx-auto flex size-20 items-center justify-center rounded-full border">
                <KeyRound className="text-primary size-10" />
              </div>
              <h1 className="text-display-md text-ink mt-6">
                {lockReason === "expired" ? "解锁状态已失效" : "这台设备还没有解锁"}
              </h1>
              <p className="text-title-md text-muted mt-4 leading-relaxed">
                {lockReason === "expired"
                  ? "可能是浏览器数据被清理，或下载清单已更新。重新输入原来的卡密即可恢复，不会重复扣费。"
                  : "已经购买过？输入卡密即可在本机解锁全部下载。换设备或换浏览器时也需要重新输入一次。"}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button type="button" onClick={redemption.openRedeem} size="lg">
                  {lockReason === "expired" ? "重新输入卡密" : "输入卡密解锁"}
                </Button>
                {lockReason === "missing" && (
                  <Button asChild variant="secondary" size="lg">
                    <Link to="/#pricing">还没购买？看看全库</Link>
                  </Button>
                )}
              </div>
            </div>
          ) : (
            /* 已解锁态: 资产清单 */
            <div className="mt-8">
              {/* 成功头 */}
              <div className="bg-surface-dark text-on-dark overflow-hidden rounded-lg p-8 md:p-12">
                <div className="flex items-start gap-4">
                  <div className="bg-canvas text-ink flex size-14 shrink-0 items-center justify-center rounded-full">
                    <Package className="size-7" />
                  </div>
                  <div>
                    <h1 className="text-display-md font-normal">完整 LUT 全库已解锁</h1>
                    <p className="text-body-md mt-2 opacity-85">
                      {TOTAL_LUT_COUNT} 款 LUT · 只需一个完整包；也可按系列单独下载
                    </p>
                    {redeemedAt && (
                      <p className="text-body-md mt-1 opacity-60">
                        解锁时间: {new Date(redeemedAt).toLocaleString("zh-CN")}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* App 内置浏览器提示 */}
              {inApp && (
                <div className="bg-signature-cream text-ink mt-6 flex items-start gap-3 rounded-md p-4" role="note">
                  <ExternalLink className="mt-0.5 size-5 shrink-0" />
                  <div className="text-body-md leading-relaxed">
                    <strong className="font-medium">当前在 App 内置浏览器中，zip 可能无法下载。</strong>
                    <br />
                    请点右上角「···」选择「在浏览器打开」，或用下方「复制链接」到电脑上下载。
                  </div>
                </div>
              )}

              {/* 下载网格 */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {assets.map((asset) => (
                  <div
                    key={asset.id}
                    className="bg-canvas border-hairline flex flex-col overflow-hidden rounded-md border"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-soft">
                      <img
                        src={packageMetaOf(asset.id)?.imageUrl}
                        alt={packageMetaOf(asset.id)?.imageAlt || asset.nameZh}
                        className="block h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-1.5"
                        style={{ background: packageMetaOf(asset.id)?.swatch || "var(--surface-strong)" }}
                        aria-hidden
                      />
                    </div>
                    <div className="grid flex-1 grid-rows-[auto_auto_1fr_auto_auto] p-5">
                      <p className="text-caption text-muted uppercase tracking-wider">
                        {asset.nameEn}
                      </p>
                      <h3 className="text-title-sm text-ink mt-1">{asset.nameZh}</h3>
                      <p className="text-body-md text-muted mt-2 leading-relaxed">
                        {packageMetaOf(asset.id)?.taglineZh || "点击下载已解锁文件。"}
                      </p>
                      <p className="text-body-md text-muted mt-3">
                        {asset.sizeLabel} · zip
                      </p>
                      <div className="mt-4 flex gap-2 self-end">
                        <Button
                          type="button"
                          onClick={() => handleDownload(asset)}
                          variant={asset.id === "complete" ? "default" : "secondary"}
                          size="sm"
                          className="flex-1"
                        >
                          <Download className="size-4" />
                          下载
                        </Button>
                        <Button
                          type="button"
                          onClick={() => handleCopy(asset)}
                          variant="secondary"
                          size="sm"
                          className="px-3"
                          aria-label={`复制 ${asset.nameZh} 下载链接`}
                          title="复制下载链接"
                        >
                          {copiedId === asset.id ? <Check className="size-4" /> : <Copy className="size-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 下一步引导 */}
              <div className="border-hairline mt-12 rounded-lg border p-6 md:p-8">
                <h2 className="text-title-lg text-ink">下载之后</h2>
                <p className="text-body-md text-muted mt-2">解压 zip 得到 .cube 文件，再导入你常用的 App：</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/blackmagic-camera-lut-guide/"
                    className="border-hairline group flex items-center justify-between gap-3 rounded-md border p-4 transition-colors hover:border-ink/30 hover:bg-surface-soft"
                  >
                    <span>
                      <span className="text-label-md text-ink block">Blackmagic Camera 导入教程</span>
                      <span className="text-muted text-sm">拍摄时监看，或直接把 LUT 录进视频</span>
                    </span>
                    <ArrowRight className="text-muted size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="/#faq"
                    className="border-hairline group flex items-center justify-between gap-3 rounded-md border p-4 transition-colors hover:border-ink/30 hover:bg-surface-soft"
                  >
                    <span>
                      <span className="text-label-md text-ink block">剪映 / LumaFusion / 达芬奇</span>
                      <span className="text-muted text-sm">常见问题里有各 App 的导入入口</span>
                    </span>
                    <ArrowRight className="text-muted size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer onBuy={redemption.openRedeem} />

      <RedeemDialog
        open={redemption.open}
        onOpenChange={redemption.setOpen}
        redeeming={redemption.redeeming}
        error={redemption.error}
        onClearError={redemption.clearError}
        productUrl={redemption.productUrl}
        onConfirm={redemption.redeem}
      />
    </div>
  );
}
