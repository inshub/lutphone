import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { HeroBand } from "@/components/sections/HeroBand";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { FilterGallery } from "@/components/sections/FilterGallery";
import { PricingBand } from "@/components/sections/PricingBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PromoVideo } from "@/components/sections/PromoVideo";
import { RedeemDialog } from "@/components/RedeemDialog";
import { MobileBuyBar } from "@/components/MobileBuyBar";
import { useRedemption } from "@/hooks/useRedemption";

/**
 * 落地页 (/)
 * 章节节奏: 先给证据, 再讲方法, 最后成交
 *   hero + 对比滑块 -> 兼容条 -> 系列浏览
 *   -> 20 秒宣传片 (结尾落在价格, 顺势进入价格区) -> 价格 -> FAQ(含 App 导入说明) -> footer
 *   原 "使用方法" 与深色 "LUT≠滤镜" 工作流卡已移除 (宣传片已覆盖该信息): 购买流程由兑换弹窗两步引导, App 导入并入 FAQ。
 */
export default function LandingPage() {
  const navigate = useNavigate();
  const showreel = useRef<{ play: (start?: number) => void }>(null);

  // 解锁成功后跳转下载页
  const redemption = useRedemption(() => {
    navigate("/download/");
  });

  useEffect(() => {
    if (window.location.hash === "#guide-steps") {
      navigate("/blackmagic-camera-lut-guide/#guide-steps", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="landing flex min-h-screen flex-col bg-canvas text-body">
      <TopNav onBuy={redemption.openRedeem} />

      <main className="flex-1">
        <HeroBand onBuy={redemption.openRedeem} onWatch={() => showreel.current?.play()} />
        <LogoStrip />
        <FilterGallery onBuy={redemption.openRedeem} />
        <PromoVideo ref={showreel} />
        <PricingBand onBuy={redemption.openRedeem} />
        <FaqSection />
      </main>

      <Footer onBuy={redemption.openRedeem} />
      <MobileBuyBar onBuy={redemption.openRedeem} />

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
