import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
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

const BLACKMAGIC_HERO =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/3d-luts/3d-luts-en-md.jpg?_v=1771470857";
const BLACKMAGIC_HUD =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/hud-controls/adjustments/3d-lut-indicator-en.jpg?_v=1771456219";
const BLACKMAGIC_SETTINGS =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/setup/setup-en-md.jpg?_v=1771466901";
const BLACKMAGIC_CAMERA =
  "https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/interactive/camera-en.jpg?_v=1771451780";

export const GUIDE_STEPS = [
  {
    title: "下载并解压 LUTphone",
    desc: "购买后在“我的下载”取得 zip，解压后保留 .cube 文件。建议先把要用的 LUT 放进 iCloud Drive 或“文件”App 中容易找到的文件夹。",
    icon: FileArchive,
  },
  {
    title: "点击右下角 Settings",
    desc: "打开 Blackmagic Camera App，点击右下角的 Settings 图标。先确认录制格式、分辨率和 Color Space 已按拍摄需求设置好。",
    icon: Settings,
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
    title: "开启录制到片段",
    desc: "找到并开启 Record LUTs to Clip / 将 LUT 录制到片段。这样录制并保存到相册的视频会直接带上所选 LUT 色彩，适合后期无需再调色的快速交付。",
    icon: MonitorCheck,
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
                  从下载 .cube、导入 Blackmagic Camera，到开启“将 LUT 录制到片段”的完整图文流程。
                  适合 iPhone / iPad / Android 上使用 LUTphone 的创作者。
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to="/download/"
                    className="bg-primary text-on-primary inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all active:scale-[0.98] active:bg-primary-active"
                  >
                    下载 LUTphone
                  </Link>
                  <a
                    href="#guide-steps"
                    className="text-ink border-hairline bg-canvas hover:border-ink/30 inline-flex min-h-12 items-center justify-center rounded-lg border px-6 py-3 text-base font-medium transition-colors"
                  >
                    查看步骤
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-hairline bg-surface-soft">
                <img
                  src={BLACKMAGIC_HERO}
                  alt="Blackmagic Camera LUT 列表界面"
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
              <p className="text-caption text-muted mb-4 uppercase tracking-wider">
                Step by Step
              </p>
              <h2 className="text-display-md text-ink">5 步直接烘焙到视频</h2>
              <p className="text-body-md text-muted mt-4 leading-relaxed">
                如果希望导出的视频直接自带套好的色彩，且后期无需再调色，按下面流程开启“将 LUT 录制到片段”。
              </p>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-5">
              {GUIDE_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.title}
                    className="bg-canvas border-hairline flex flex-col rounded-md border p-5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-caption text-muted tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="bg-signature-cream text-ink flex size-10 items-center justify-center rounded-full">
                        <Icon className="size-5" />
                      </span>
                    </div>
                    <h3 className="text-title-sm text-ink mt-5">{step.title}</h3>
                    <p className="text-body-md text-muted mt-3 leading-relaxed">
                      {step.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-pad bg-canvas">
          <div className="container-edit">
            <div className="bg-surface-dark text-on-dark overflow-hidden rounded-lg p-8 md:p-12">
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <p className="text-caption mb-4 uppercase tracking-wider text-white/70">
                    Fastest Workflow
                  </p>
                  <h2 className="text-display-md font-normal">
                    拍摄时直接将 LUT 烘焙到视频中
                  </h2>
                  <p className="text-body-md mt-4 leading-relaxed opacity-85">
                    开启 Record LUTs to Clip / 将 LUT 录制到片段 后，Blackmagic Camera 会把当前选择的 LUT 直接写入录制画面。
                    这种方式最快，适合短视频、样片和不再进入复杂调色流程的素材。
                  </p>
                </div>
                <div className="overflow-hidden rounded-md bg-black/30">
                  <img
                    src={BLACKMAGIC_HUD}
                    alt="Blackmagic Camera HUD 上的 3D LUT 指示器"
                    className="block aspect-[16/9] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-canvas pt-0">
          <div className="container-edit">
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="bg-signature-cream text-ink rounded-md p-6 md:p-8">
                <h2 className="text-title-lg">设置入口在哪里</h2>
                <p className="text-body-md text-body mt-3 leading-relaxed">
                  Blackmagic Camera 的 Settings 集中管理 Record、Camera、Audio 和 Monitor。
                  如果你找不到 LUT 入口，先确认 App 已更新到较新版本，再从 HUD 的 LUT 图标或 Settings 里的监看相关设置进入。
                </p>
                <div className="mt-6 overflow-hidden rounded-md bg-canvas">
                  <img
                    src={BLACKMAGIC_SETTINGS}
                    alt="Blackmagic Camera 设置页面"
                    className="block aspect-[16/9] w-full object-cover"
                    loading="lazy"
                  />
                </div>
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
                  <p className="text-caption text-muted uppercase tracking-wider">
                    Sources
                  </p>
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
        productUrl={redemption.productUrl}
        onConfirm={redemption.redeem}
      />
    </div>
  );
}
