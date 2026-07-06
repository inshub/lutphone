/**
 * 效果对比签名卡 (DESIGN signature-coral-card)
 * 全幅深珊瑚色卡 + 白字, 是页面的品牌张力时刻 (voltage moment)。
 * 圆角 lg(12), 内边距 xxl(48)。
 * 章节节奏: 白 hero -> 珊瑚签名卡 (DESIGN 推荐的节奏切换)。
 */
const COMPARISONS = [
  {
    name: "Apple Log Restore",
    sceneZh: "校正",
    desc: "先建立准确的 Rec.709 或自然基准，让后续风格化更稳定。",
    imageUrl:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Color grading interface on a video editing screen",
  },
  {
    name: "Film Stocks",
    sceneZh: "胶片",
    desc: "Kodak、Fuji、Agfa、Polaroid 覆盖人像、街头与复古影像。",
    imageUrl:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Vintage instant camera on a colorful background",
  },
  {
    name: "Iwai Cinema",
    sceneZh: "电影",
    desc: "柔光、低对比和清冷肤色，让生活片段更有叙事感。",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Warm cinematic outdoor lifestyle scene",
  },
];

export function BeforeAfter() {
  return (
    <section className="section-pad bg-canvas">
      <div className="container-edit">
        {/* 珊瑚签名卡 */}
        <div className="bg-signature-coral text-on-dark overflow-hidden rounded-lg p-8 md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-display-md font-normal">
              不是滤镜，是色彩科学
            </h2>
            <p className="text-body-md mt-4 leading-relaxed opacity-90">
              LUTphone 不是单一滤镜包，而是一套从技术校正到风格创作的手机影像调色库。
              先处理 Apple Log / Rec.709 的色彩基准，再进入胶片、日系电影和实验色彩风格。
            </p>
          </div>

          {/* 对比三联画 (DESIGN demo-grid, 高度故意不均) */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {COMPARISONS.map((item, idx) => (
              <div
                key={item.name}
                className={idx === 1 ? "md:mt-8" : idx === 2 ? "md:-mt-4" : ""}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-black/20">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="block h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-caption uppercase tracking-wider opacity-70">
                    {item.sceneZh} · {item.name}
                  </p>
                  <p className="text-body-md mt-2 leading-relaxed opacity-95">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
