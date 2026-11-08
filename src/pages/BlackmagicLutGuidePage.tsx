import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Film,
  Download,
  ExternalLink,
  FileArchive,
  MonitorCheck,
  Settings,
  SlidersHorizontal,
} from "lucide-react";

import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { RedeemDialog } from "@/components/RedeemDialog";
import { useRedemption } from "@/hooks/useRedemption";
import { Button } from "@/components/ui/button";
import { TOTAL_LUT_COUNT } from "@/lib/luts";
import { PRICE } from "@/lib/pricing";

const BLACKMAGIC_HERO =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/3d-luts/3d-luts-en-md.jpg?_v=1771470857";
const BLACKMAGIC_HUD =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/hud-controls/adjustments/3d-lut-indicator-en.jpg?_v=1771456219";
const BLACKMAGIC_SETTINGS =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/setup/setup-en-md.jpg?_v=1771466901";
const BLACKMAGIC_CAMERA =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/interactive/camera-en.jpg?_v=1771451780";

export const GUIDE_STEPS: {
  title: string;
  desc: string;
  icon: typeof Settings;
  image?: { src: string; alt: string };
}[] = [
  {
    title: "下载并解压 LUTphone",
    desc: "购买后在“我的下载”取得 zip，解压后保留 .cube 文件。建议先把要用的 LUT 放进 iCloud Drive 或“文件”App 中容易找到的文件夹。",
    icon: FileArchive,
  },
  {
    title: "点击右下角 Settings",
    desc: "打开 Blackmagic Camera App，点击右下角的 Settings 图标。先确认录制格式、分辨率和 Color Space 已按拍摄需求设置好。",
    icon: Settings,
    image: { src: BLACKMAGIC_SETTINGS, alt: "Blackmagic Camera 设置页面，含 Record、Camera、Audio、Monitor 分组" },
  },
  {
    title: "进入 LUTs 选项卡",
    desc: "在设置页进入 LUTs 选项卡，打开 LUT 管理列表。如果 App 版本界面略有不同，也可以从 HUD 上的 LUT 图标进入 LUT 相关设置。",
    icon: SlidersHorizontal,
  },
  {
    title: "导入 .cube 并选择",
    desc: "选择 Import / Add LUT，从“文件”App 找到 LUTphone 的 .cube 文件。导入后在列表里打开需要的 LUT；若刚导入没有立刻出现，先退出该面板再进入一次。",
    icon: Download,
  },
  {
    title: "选择监看或录制到片段",
    desc: "如需直接出片，开启 Record LUTs to Clip / 将 LUT 录制到片段，录下的视频会直接带上所选 LUT 色彩；如果后期还要精修，保持关闭，只用 LUT 监看。",
    icon: MonitorCheck,
    image: { src: BLACKMAGIC_HUD, alt: "Blackmagic Camera 画面上的 3D LUT 已启用指示" },
  },
];

const CHECKS = [
  "LUT 文件使用 .cube 格式；官方说明 Blackmagic Camera 支持行业标准 17 点和 33 点 3D LUT。",
  "Apple Log 原片偏灰是正常现象，LUT 主要帮助你在拍摄时看到接近成片的观感。",
  "若后期还要精修，优先只用 LUT 监看；若要最快速出片，再开启“将 LUT 录制到片段”。",
  "同一场景尽量先锁定白平衡、曝光和 ISO，再评估 LUT 效果。",
];

const SOURCES = [
  {
    label: "Blackmagic Camera 官方页面",
    href: "https://www.blackmagicdesign.com/products/blackmagiccamera",
  },
  {
    label: "App Store · Blackmagic Camera",
    href: "https://apps.apple.com/us/app/blackmagic-camera/id6449580241",
  },
  {
    label: "Google Play · Blackmagic Camera",
    href: "https://play.google.com/store/apps/details?id=com.blackmagicdesign.android.blackmagiccam",
  },
];

export default function BlackmagicLutGuidePage() {
  const navigate = useNavigate();
  const redemption = useRedemption(() => {
    navigate("/download/");
  });

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopNav onBuy={redemption.openRedeem} />

      <main className="flex-1">
        <section className="section-pad bg-canvas">
          <div className="container-edit">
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

            <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-caption text-muted mb-6 uppercase tracking-wider">
                  Blackmagic Camera · LUTphone Guide
                </p>
                <h1 className="text-display-lg text-ink">
                  Blackmagic Camera
                  <br />
                  如何使用 LUT
                </h1>
                <p className="text-title-md text-muted mt-6 max-w-2xl leading-relaxed">
                  从下载 .cube、导入 Blackmagic Camera，到选择“仅监看”还是“将 LUT 录制到片段”的完整图文流程。
                  适用于 iPhone / iPad / Android。
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg">
                    <a href="#guide-steps">开始看教程</a>
                  </Button>
                  <Button type="button" variant="secondary" size="lg" onClick={redemption.openRedeem}>
                    还没有 LUT？¥{PRICE} 获取 {TOTAL_LUT_COUNT} 款
                  </Button>
                </div>
                <p className="text-body-md text-muted mt-4">
                  已购买？
                  <Link to="/download/" className="text-link ml-1 underline-offset-4 hover:underline">
                    前往我的下载
                  </Link>
                </p>
              </div>

              <div className="overflow-hidden rounded-lg border border-hairline bg-surface-soft">
                <img
                  src={BLACKMAGIC_HERO}
                  alt="Blackmagic Camera 的 LUT 列表界面"
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="guide-steps" className="section-pad bg-surface-soft">
          <div className="container-edit">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow mb-4">图文步骤</p>
              <h2 className="text-display-md text-ink">5 步导入并套用 LUT</h2>
              <p className="text-body-md text-muted mt-4 leading-relaxed">
                全程约 3 分钟。第 5 步可以按需求选择：只用 LUT 监看，或直接录进视频。
              </p>
            </div>

            <ol className="mx-auto mt-12 max-w-3xl">
              {GUIDE_STEPS.map((step, index) => {
                const Icon = step.icon;
                const last = index === GUIDE_STEPS.length - 1;
                return (
                  <li key={step.title} className="relative flex gap-4 md:gap-6">
                    {/* 时间线: 序号 + 竖线 */}
                    <div className="flex flex-col items-center">
                      <span className="bg-ink text-on-dark flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-medium tabular-nums">
                        {index + 1}
                      </span>
                      {!last && <span className="bg-hairline my-2 w-px flex-1" aria-hidden />}
                    </div>
                    <article className={last ? "min-w-0 flex-1" : "min-w-0 flex-1 pb-10"}>
                      <h3 className="text-title-md text-ink flex items-center gap-2 pt-1.5">
                        {step.title}
                        <Icon className="text-muted size-5" aria-hidden />
                      </h3>
                      <p className="text-body-md text-body mt-2 leading-relaxed">{step.desc}</p>
                      {step.image && (
                        <figure className="border-hairline bg-canvas mt-4 overflow-hidden rounded-md border">
                          <img
                            src={step.image.src}
                            alt={step.image.alt}
                            width={1200}
                            height={675}
                            className="block aspect-[16/9] w-full object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="text-muted px-4 py-2.5 text-xs">
                            图：Blackmagic Design 官方界面示意（英文版）
                          </figcaption>
                        </figure>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 监看 vs 录制到片段 */}
        <section className="section-pad bg-canvas">
          <div className="container-edit">
            <div className="bg-surface-dark text-on-dark overflow-hidden rounded-lg p-8 md:p-12">
              <p className="text-caption mb-4 uppercase tracking-wider text-white/70">Monitor or Bake</p>
              <h2 className="text-display-md font-normal">只监看，还是录进视频？</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-md border border-white/12 bg-white/5 p-6">
                  <Eye className="size-6 text-white/80" aria-hidden />
                  <h3 className="text-title-md mt-4">仅用 LUT 监看</h3>
                  <p className="text-body-md mt-2 leading-relaxed text-white/75">
                    录下的仍是 Apple Log 原片，后期可以换 LUT、再精修。适合正式作品、需要调色空间的素材。
                  </p>
                </div>
                <div className="rounded-md border border-white/12 bg-white/5 p-6">
                  <Film className="size-6 text-white/80" aria-hidden />
                  <h3 className="text-title-md mt-4">将 LUT 录制到片段</h3>
                  <p className="text-body-md mt-2 leading-relaxed text-white/75">
                    色彩直接写入视频，拍完即可发布，但之后无法撤销。适合短视频、vlog 和快速交付。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-canvas pt-0">
          <div className="container-edit">
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="bg-signature-cream text-ink self-start rounded-md p-6 md:p-8">
                <h2 className="text-title-lg">找不到 LUT 入口？</h2>
                <p className="text-body-md text-body mt-3 leading-relaxed">
                  Blackmagic Camera 的 Settings 集中管理 Record、Camera、Audio 和 Monitor。
                  如果你找不到 LUT 入口，先确认 App 已更新到较新版本，再从 HUD 的 LUT 图标或 Settings 里的监看相关设置进入。
                </p>
              </article>

              <article className="bg-canvas border-hairline rounded-md border p-6 md:p-8">
                <h2 className="text-title-lg text-ink">拍摄前检查</h2>
                <div className="mt-5 space-y-4">
                  {CHECKS.map((item) => (
                    <div key={item} className="flex gap-3">
                      <CheckCircle2 className="text-success mt-0.5 size-5 shrink-0" />
                      <p className="text-body-md text-body leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 overflow-hidden rounded-md bg-surface-soft">
                  <img
                    src={BLACKMAGIC_CAMERA}
                    alt="Blackmagic Camera 拍摄主界面"
                    className="block aspect-[16/9] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad bg-canvas pt-0">
          <div className="container-edit">
            <div className="border-hairline rounded-lg border p-6 md:p-8">
              <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <p className="eyebrow">参考</p>
                  <h2 className="text-title-lg text-ink mt-3">资料来源</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {SOURCES.map((source) => (
                    <a
                      key={source.href}
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-body-md text-ink border-hairline flex min-h-14 items-center justify-between gap-3 rounded-md border px-4 py-3 transition-colors hover:border-ink/30"
                    >
                      <span>{source.label}</span>
                      <ExternalLink className="size-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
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
