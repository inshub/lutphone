/**
 * 深色签名 CTA (DESIGN hero-card-dark)
 * 深色 surface-dark (#181d26) 全幅卡 + 白字。
 * 章节节奏: 白画廊 -> 深色 CTA (切换模式, 打破单调)。
 */
export function SignatureDarkCTA({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="section-pad bg-canvas">
      <div className="container-edit">
        <div className="bg-surface-dark text-on-dark overflow-hidden rounded-lg p-8 md:p-12 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-display-md font-normal leading-tight">
                不止套滤镜，
                <br />
                而是一套调色工作流。
              </h2>
              <p className="text-body-md mt-6 max-w-md leading-relaxed opacity-85">
                从 Apple Log 基础还原、Rec.709 普通素材，到富士胶片模拟、
                经典胶片库存和日系电影色，拍摄后的第一步到最终风格都放在同一个下载包里。
              </p>
              <button
                type="button"
                onClick={onBuy}
                className="bg-canvas text-ink hover:border-ink mt-8 rounded-lg border border-transparent px-8 py-4 text-base font-medium shadow-sm transition-all active:scale-[0.98]"
              >
                解锁完整全库
              </button>
            </div>

            {/* 数据列 */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-pricing-display font-normal">58</p>
                <p className="text-body-md mt-1 opacity-75">款 LUT</p>
              </div>
              <div>
                <p className="text-pricing-display font-normal">6</p>
                <p className="text-body-md mt-1 opacity-75">个系列</p>
              </div>
              <div>
                <p className="text-pricing-display font-normal">∞</p>
                <p className="text-body-md mt-1 opacity-75">永久使用</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
