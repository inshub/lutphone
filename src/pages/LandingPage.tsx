import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { HeroBand } from "@/components/sections/HeroBand";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { FilterGallery } from "@/components/sections/FilterGallery";
import { SignatureDarkCTA } from "@/components/sections/SignatureDarkCTA";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PricingBand } from "@/components/sections/PricingBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { RedeemDialog } from "@/components/RedeemDialog";
import { useRedemption } from "@/hooks/useRedemption";

/**
 * 落地页 (/)
 * 章节节奏 (遵循 DESIGN.md 推荐的 signature card 节奏):
 *   白 hero -> 设备 logo 条 -> 珊瑚签名对比卡 -> 白画廊
 *   -> 深色 CTA -> 步骤 -> 价格(soft) -> 白 FAQ -> footer
 */
export default function LandingPage() {
  const navigate = useNavigate();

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
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopNav onBuy={redemption.openRedeem} />

      <main className="flex-1">
        <HeroBand onBuy={redemption.openRedeem} />
        <LogoStrip />
        <BeforeAfter />
        <FilterGallery onBuy={redemption.openRedeem} />
        <SignatureDarkCTA onBuy={redemption.openRedeem} />
        <HowItWorks onBuy={redemption.openRedeem} />
        <PricingBand onBuy={redemption.openRedeem} />
        <FaqSection />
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
