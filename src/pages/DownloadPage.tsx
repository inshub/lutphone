import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Download, KeyRound, Loader2, Package } from "lucide-react";

import type { LutAssetItem } from "@/lib/types";
import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { RedeemDialog } from "@/components/RedeemDialog";
import { useRedemption } from "@/hooks/useRedemption";
import { DOWNLOAD_PACKAGES } from "@/lib/luts";
import { Button } from "@/components/ui/button";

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
  const [error, setError] = useState<string | null>(null);

  const redemption = useRedemption((res) => {
    setError(null);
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
        setError("尚未解锁卡密");
        setLoading(false);
        return;
      }
      try {
        const res = await loadAssets();
        if (cancelled) return;
        if (!res) {
          setError("下载令牌已失效");
          toast.error("下载令牌已失效，请重新输入卡密。");
          return;
        }
        setAssets(res.assets);
        setRedeemedAt(res.redeemedAt);
      } catch (err) {
        if (cancelled) return;
        const message = (err as Error).message;
        setError(message || "下载令牌已失效");
        toast.error("下载令牌已失效，请重新输入卡密。");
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
            <div className="mt-16 flex flex-col items-center justify-center gap-3 py-20">
              <Loader2 className="text-muted size-8 animate-spin" />
              <p className="text-body-md text-muted">正在加载下载清单…</p>
            </div>
          ) : error ? (
            /* 未解锁/令牌失效态 */
            <div className="mx-auto mt-12 max-w-md text-center">
              <div className="bg-surface-soft border-hairline mx-auto flex size-20 items-center justify-center rounded-full border">
                <KeyRound className="text-primary size-10" />
              </div>
              <h1 className="text-display-md text-ink mt-6">需要先解锁卡密</h1>
              <p className="text-title-md text-muted mt-4 leading-relaxed">
                你的下载令牌已失效或本机尚未解锁。请输入购买后收到的卡密解锁全部 LUTs。
              </p>
              <Button
                type="button"
                onClick={redemption.openRedeem}
                size="lg"
                className="mt-8"
              >
                输入卡密解锁
              </Button>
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
                      58 款 LUT · 完整包、系列包和素材包均可下载
                    </p>
                    {redeemedAt && (
                      <p className="text-body-md mt-1 opacity-60">
                        解锁时间: {new Date(redeemedAt).toLocaleString("zh-CN")}
                      </p>
                    )}
                  </div>
                </div>
              </div>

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
                      <Button
                        type="button"
                        onClick={() => handleDownload(asset)}
                        variant={asset.id === "complete" ? "default" : "secondary"}
                        size="sm"
                        className="mt-4 w-full self-end"
                      >
                        <Download className="size-4" />
                        下载
                      </Button>
                    </div>
                  </div>
                ))}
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
        productUrl={redemption.productUrl}
        onConfirm={redemption.redeem}
      />
    </div>
  );
}
