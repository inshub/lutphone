/**
 * LUTphone 产品元数据。
 * 页面展示按系列组织，下载资产按 COS zip 包组织。
 */

export interface LutCollection {
  id: string;
  nameZh: string;
  nameEn: string;
  count: number;
  taglineZh: string;
  taglineEn: string;
  swatch: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  items: LutItem[];
  packagePath: string;
}

export interface LutItem {
  id: string;
  nameZh: string;
  nameEn: string;
  taglineZh: string;
}

export interface DownloadPackage {
  id: string;
  nameZh: string;
  nameEn: string;
  taglineZh: string;
  cosPath: string;
  sizeLabel: string;
  swatch: string;
  imageUrl: string;
  imageAlt: string;
}

export const LUT_COLLECTIONS: LutCollection[] = [
  {
    id: "apple-log-restore",
    nameZh: "Apple Log 基础还原",
    nameEn: "Apple Log Restore",
    count: 5,
    taglineZh: "先把 Log 画面拉回正确基准，再进入风格化调色。",
    taglineEn: "A clean technical base before creative grading.",
    swatch: "var(--surface-strong)",
    imageUrl:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Video editing timeline and color grading workspace",
    highlights: ["Rec.709", "Nature", "Fuji 3513", "Kodak 2383 D60", "WDR"],
    items: [
      {
        id: "apple-log-to-rec709",
        nameZh: "Apple Log to Rec.709",
        nameEn: "Apple Log to Rec.709",
        taglineZh: "把 Apple Log 快速还原到标准 Rec.709 基准，适合作为后续调色起点。",
      },
      {
        id: "apple-log-to-nature",
        nameZh: "自然还原",
        nameEn: "Apple Log to Nature",
        taglineZh: "更柔和的自然色彩转换，适合生活记录、人像和低干预影像。",
      },
      {
        id: "apple-log-to-fuji-3513",
        nameZh: "Fuji 3513 基准",
        nameEn: "Apple Log to Fuji 3513",
        taglineZh: "带有富士胶片底色的还原版本，在校正阶段就建立温润色彩倾向。",
      },
      {
        id: "alog-kodak-2383-d60",
        nameZh: "Kodak 2383 D60",
        nameEn: "Alog Kodak 2383 D60",
        taglineZh: "偏电影拷贝片的对比和高光质感，适合叙事短片与情绪画面。",
      },
      {
        id: "apple-log-to-wdr",
        nameZh: "宽动态还原",
        nameEn: "Apple Log to WDR",
        taglineZh: "保留更多亮暗层次，适合高反差场景和需要二次精修的素材。",
      },
    ],
    packagePath: "v1/packages/apple-log-restore-v1.zip",
  },
  {
    id: "fujifilm-applelog",
    nameZh: "Fujifilm Apple Log 胶片模拟",
    nameEn: "Fujifilm Apple Log",
    count: 10,
    taglineZh: "为 iPhone Apple Log 准备的富士经典色彩，保留肤色、层次和胶片感。",
    taglineEn: "Classic Fujifilm color tuned for iPhone Apple Log.",
    swatch: "var(--signature-coral)",
    imageUrl:
      "https://images.unsplash.com/photo-1493804714600-6edb1cd93080?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Hand holding a vintage film camera against a blue sky",
    highlights: ["Provia", "Velvia", "Astia", "Classic Chrome", "Reala ACE"],
    items: [
      {
        id: "applelog-provia",
        nameZh: "标准",
        nameEn: "PROVIA / Standard",
        taglineZh: "中性、均衡、干净，适合日常视频和需要真实还原的素材。",
      },
      {
        id: "applelog-velvia",
        nameZh: "鲜艳",
        nameEn: "Velvia / Vivid",
        taglineZh: "更高饱和与更深对比，适合风光、城市色彩和旅行片段。",
      },
      {
        id: "applelog-astia",
        nameZh: "柔和",
        nameEn: "ASTIA / Soft",
        taglineZh: "低刺激的对比和更友好的肤色，适合人像与家庭影像。",
      },
      {
        id: "applelog-classic-chrome",
        nameZh: "经典正片",
        nameEn: "Classic Chrome",
        taglineZh: "低饱和、偏暖、带纪实感，适合街头、旅行和城市故事。",
      },
      {
        id: "applelog-classic-neg",
        nameZh: "经典负片",
        nameEn: "Classic Neg.",
        taglineZh: "负片式色彩偏移和更强反差，适合复古生活感画面。",
      },
      {
        id: "applelog-acros",
        nameZh: "黑白胶片",
        nameEn: "ACROS",
        taglineZh: "细腻灰阶和柔和过渡，适合黑白人像、街拍和情绪片。",
      },
      {
        id: "applelog-eterna",
        nameZh: "电影",
        nameEn: "ETERNA / Cinema",
        taglineZh: "低对比、低饱和、柔和高光，适合叙事型视频。",
      },
      {
        id: "applelog-eterna-bb",
        nameZh: "电影漂白",
        nameEn: "ETERNA Bleach Bypass",
        taglineZh: "更冷、更硬、更低饱和，适合悬疑、工业和强情绪画面。",
      },
      {
        id: "applelog-reala-ace",
        nameZh: "Reala ACE",
        nameEn: "REALA ACE",
        taglineZh: "自然肤色与顺滑明暗过渡，适合人像、婚礼和日常记录。",
      },
      {
        id: "applelog-pro-neg-std",
        nameZh: "专业负片标准",
        nameEn: "PRO Neg.Std",
        taglineZh: "更柔和的人像负片质感，保留肤色细节和后期空间。",
      },
    ],
    packagePath: "v1/packages/fujifilm-applelog-v1.zip",
  },
  {
    id: "fujifilm-rec709",
    nameZh: "Rec.709 Fujifilm 胶片模拟",
    nameEn: "Rec.709 Fujifilm",
    count: 10,
    taglineZh: "不拍 Log 也能使用的富士色彩版本，适合日常视频和普通素材。",
    taglineEn: "Fujifilm-inspired looks for standard Rec.709 footage.",
    swatch: "var(--signature-mint)",
    imageUrl:
      "https://images.unsplash.com/photo-1516961642265-531546e84af2?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Black and gray camera on a clean surface",
    highlights: ["Eterna", "Acros", "Classic Neg.", "PRO Neg.Std", "Eterna BB"],
    items: [
      {
        id: "rec709-provia",
        nameZh: "标准",
        nameEn: "Rec.709 PROVIA",
        taglineZh: "给普通 Rec.709 素材使用的中性富士基准色。",
      },
      {
        id: "rec709-velvia",
        nameZh: "鲜艳",
        nameEn: "Rec.709 Velvia",
        taglineZh: "增强天空、植被和城市色彩，适合旅行和风光素材。",
      },
      {
        id: "rec709-astia",
        nameZh: "柔和",
        nameEn: "Rec.709 ASTIA",
        taglineZh: "更温和的人像色彩，不拍 Log 也能快速得到柔和质感。",
      },
      {
        id: "rec709-classic-chrome",
        nameZh: "经典正片",
        nameEn: "Rec.709 Classic Chrome",
        taglineZh: "降低饱和并压住高光，适合纪实、街头和城市片段。",
      },
      {
        id: "rec709-classic-neg",
        nameZh: "经典负片",
        nameEn: "Rec.709 Classic Neg.",
        taglineZh: "更强对比和复古负片色彩，适合生活方式内容。",
      },
      {
        id: "rec709-acros",
        nameZh: "黑白胶片",
        nameEn: "Rec.709 ACROS",
        taglineZh: "把普通素材转换成细腻黑白灰阶，适合人像和街拍。",
      },
      {
        id: "rec709-eterna",
        nameZh: "电影",
        nameEn: "Rec.709 ETERNA",
        taglineZh: "低对比电影底色，适合已经是标准色彩空间的视频。",
      },
      {
        id: "rec709-eterna-bb",
        nameZh: "电影漂白",
        nameEn: "Rec.709 ETERNA BB",
        taglineZh: "冷峻、去饱和、带硬朗对比，适合强叙事风格。",
      },
      {
        id: "rec709-reala-ace",
        nameZh: "Reala ACE",
        nameEn: "Rec.709 REALA ACE",
        taglineZh: "自然肤色与稳妥色彩，适合日常素材快速成片。",
      },
      {
        id: "rec709-pro-neg-std",
        nameZh: "专业负片标准",
        nameEn: "Rec.709 PRO Neg.Std",
        taglineZh: "人像友好的低反差负片基调，适合商业和人物素材。",
      },
    ],
    packagePath: "v1/packages/fujifilm-rec709-v1.zip",
  },
  {
    id: "classic-film-stocks",
    nameZh: "经典胶片库存",
    nameEn: "Classic Film Stocks",
    count: 23,
    taglineZh: "从 Kodak 人像负片到 Polaroid 即时成像，覆盖更宽的胶片审美。",
    taglineEn: "Kodak, Fuji, Agfa, Polaroid and other film-stock inspired looks.",
    swatch: "var(--signature-yellow)",
    imageUrl:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Vintage instant camera on a yellow background",
    highlights: ["Kodak Portra", "Kodak Gold", "Fuji Pro400H", "Agfa", "Polaroid"],
    items: [
      {
        id: "kodak-gold-200",
        nameZh: "Kodak Gold 200",
        nameEn: "Kodak Gold 200",
        taglineZh: "温暖、亲切、带日常感的经典消费级胶片色。",
      },
      {
        id: "kodak-gold-800",
        nameZh: "Kodak Gold 800",
        nameEn: "Kodak Gold 800",
        taglineZh: "更强暖调和颗粒感想象，适合夜晚、室内和复古快照。",
      },
      {
        id: "kodak-portra-160",
        nameZh: "Kodak Portra 160",
        nameEn: "Kodak Portra 160",
        taglineZh: "柔和、细腻、低颗粒感的人像负片气质。",
      },
      {
        id: "kodak-portra-400",
        nameZh: "Kodak Portra 400",
        nameEn: "Kodak Portra 400",
        taglineZh: "更通用的人像胶片基调，肤色自然且色彩耐看。",
      },
      {
        id: "kodak-ektar-100",
        nameZh: "Kodak Ektar 100",
        nameEn: "Kodak Ektar 100",
        taglineZh: "更高饱和和锐利色彩，适合风光、静物和鲜艳场景。",
      },
      {
        id: "kodak-ultramax-400",
        nameZh: "Kodak Ultramax 400",
        nameEn: "Kodak Ultramax 400",
        taglineZh: "生活化、明快、容易出片的快照胶片风格。",
      },
      {
        id: "kodachrome-generic",
        nameZh: "Kodachrome",
        nameEn: "Kodachrome Generic",
        taglineZh: "经典反转片式色彩，红黄更稳，画面更有年代感。",
      },
      {
        id: "technicolor-2-hc",
        nameZh: "Technicolor",
        nameEn: "Technicolor 2 HC",
        taglineZh: "更戏剧化的高对比色彩，适合复古电影感画面。",
      },
      {
        id: "autochrome-v4",
        nameZh: "Autochrome",
        nameEn: "Autochrome V4",
        taglineZh: "早期彩色摄影的柔雾和古典色彩，适合怀旧影像。",
      },
      {
        id: "agfa-optima-100",
        nameZh: "Agfa Optima 100",
        nameEn: "Agfa Optima 100",
        taglineZh: "干净、明亮、稍带欧洲胶片感的日常色彩。",
      },
      {
        id: "agfa-optima-200",
        nameZh: "Agfa Optima 200",
        nameEn: "Agfa Optima 200",
        taglineZh: "比 100 更浓郁，适合街头、旅行和自然光人像。",
      },
      {
        id: "agfacolor-xp-160",
        nameZh: "Agfacolor XP 160",
        nameEn: "Agfacolor XP 160",
        taglineZh: "柔和偏复古的彩色负片感，适合低饱和生活画面。",
      },
      {
        id: "agfacolor-40s",
        nameZh: "Agfacolor 40s",
        nameEn: "Agfacolor 40s",
        taglineZh: "更旧时代的色彩偏移，适合做年代感和档案感。",
      },
      {
        id: "fujicolor-200",
        nameZh: "Fujicolor 200",
        nameEn: "Fujicolor 200",
        taglineZh: "清爽、绿色友好、适合户外日常的 Fuji 消费胶片色。",
      },
      {
        id: "fuji-pro-400h",
        nameZh: "Fuji Pro 400H",
        nameEn: "Fuji Pro 400H",
        taglineZh: "柔和清透的人像负片风格，适合婚礼和自然光人像。",
      },
      {
        id: "fuji-fortia-sp",
        nameZh: "Fuji Fortia SP",
        nameEn: "Fuji Fortia SP",
        taglineZh: "高饱和反转片倾向，适合花卉、风光和强色彩画面。",
      },
      {
        id: "fuji-fp-100c",
        nameZh: "Fuji FP-100C",
        nameEn: "Fuji FP-100C",
        taglineZh: "即时成像的柔和色彩与轻微偏移，适合复古照片感。",
      },
      {
        id: "fuji-fp-100c-v3",
        nameZh: "Fuji FP-100C V1",
        nameEn: "Fuji FP-100C V1",
        taglineZh: "FP-100C 的变化版本，色彩更轻，适合清淡人像。",
      },
      {
        id: "fuji-fp-100c-v4",
        nameZh: "Fuji FP-100C V2",
        nameEn: "Fuji FP-100C V2",
        taglineZh: "更明显的即时胶片氛围，适合静物和生活方式内容。",
      },
      {
        id: "fuji-instax-mini",
        nameZh: "Instax Mini",
        nameEn: "Fuji Instax Mini",
        taglineZh: "明快、可爱、偏即时拍立得的轻松色彩。",
      },
      {
        id: "polaroid-600",
        nameZh: "Polaroid 600",
        nameEn: "Polaroid 600",
        taglineZh: "经典宝丽来色彩，柔和、偏暖、带轻微年代感。",
      },
      {
        id: "polaroid-669",
        nameZh: "Polaroid 669",
        nameEn: "Polaroid 669",
        taglineZh: "更艺术化的即时成像色彩，适合人像和静物。",
      },
      {
        id: "polaroid-690",
        nameZh: "Polaroid 690",
        nameEn: "Polaroid 690",
        taglineZh: "对比略强的宝丽来质感，适合复古生活影像。",
      },
    ],
    packagePath: "v1/packages/classic-film-stocks-v1.zip",
  },
  {
    id: "iwai-shunji",
    nameZh: "岩井俊二日系电影色",
    nameEn: "Iwai Shunji Cinema",
    count: 6,
    taglineZh: "低对比、柔光、清冷与青春感，适合日系叙事和生活片段。",
    taglineEn: "Soft, low-contrast Japanese cinema tones for narrative scenes.",
    swatch: "var(--signature-peach)",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Warm cinematic outdoor scene near water and trees",
    highlights: ["柔光", "低饱和", "清冷肤色", "生活片段", "青春叙事"],
    items: [
      {
        id: "iwai-shunji-01",
        nameZh: "岩井俊二 01",
        nameEn: "Iwai Shunji 01",
        taglineZh: "清淡柔和的日系基调，适合生活片段和自然光人像。",
      },
      {
        id: "iwai-shunji-02",
        nameZh: "岩井俊二 02",
        nameEn: "Iwai Shunji 02",
        taglineZh: "更低对比、更安静的画面情绪，适合叙事短片。",
      },
      {
        id: "iwai-shunji-03",
        nameZh: "岩井俊二 03",
        nameEn: "Iwai Shunji 03",
        taglineZh: "偏清冷的青春感色彩，适合校园、街道和阴天素材。",
      },
      {
        id: "iwai-shunji-04",
        nameZh: "岩井俊二 04",
        nameEn: "Iwai Shunji 04",
        taglineZh: "柔光和轻微褪色感更明显，适合回忆感画面。",
      },
      {
        id: "iwai-shunji-05",
        nameZh: "岩井俊二 05",
        nameEn: "Iwai Shunji 05",
        taglineZh: "更温柔的人像倾向，适合肤色、逆光和室内自然光。",
      },
      {
        id: "iwai-shunji-06",
        nameZh: "岩井俊二 06",
        nameEn: "Iwai Shunji 06",
        taglineZh: "轻量版本，适合只需要一点日系电影氛围的素材。",
      },
    ],
    packagePath: "v1/packages/iwai-shunji-v1.zip",
  },
  {
    id: "kodak-colorful",
    nameZh: "Kodak Colorful 实验色彩",
    nameEn: "Kodak Colorful",
    count: 4,
    taglineZh: "用彩色黑位制造强烈情绪，适合 MV、海报视频和实验短片。",
    taglineEn: "Colorful black-point treatments for punchy stylized footage.",
    swatch: "var(--surface-dark)",
    imageUrl:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Colorful concert lights and a crowd for stylized footage",
    highlights: ["Red Black", "Blue Black", "Yellow Black", "Gray Black"],
    items: [
      {
        id: "red-black",
        nameZh: "红黑",
        nameEn: "Red Black",
        taglineZh: "把暗部推向红色情绪，适合强烈、危险或音乐化画面。",
      },
      {
        id: "blue-black",
        nameZh: "蓝黑",
        nameEn: "Blue Black",
        taglineZh: "冷色暗部和更硬的氛围，适合夜景、科技感和孤独感。",
      },
      {
        id: "yellow-black",
        nameZh: "黄黑",
        nameEn: "Yellow Black",
        taglineZh: "暖黄暗部带来复古海报感，适合街头和实验影像。",
      },
      {
        id: "gray-black",
        nameZh: "灰黑",
        nameEn: "Gray Black",
        taglineZh: "克制的灰黑基调，适合低饱和、强图形感画面。",
      },
    ],
    packagePath: "v1/packages/kodak-colorful-v1.zip",
  },
];

export const DOWNLOAD_PACKAGES: DownloadPackage[] = [
  {
    id: "complete",
    nameZh: "LUTphone 完整全库",
    nameEn: "LUTphone Complete Pack",
    taglineZh: "58 款 LUT、预览图和品牌水印素材，一次下载。",
    cosPath: "v1/packages/lutphone-complete-v1.zip",
    sizeLabel: "54 MB",
    swatch: "linear-gradient(135deg, var(--signature-coral), var(--signature-mint))",
    imageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Film production monitor and cinematic equipment",
  },
  ...LUT_COLLECTIONS.map((item) => ({
    id: item.id,
    nameZh: item.nameZh,
    nameEn: item.nameEn,
    taglineZh: `${item.count} 款 LUT · ${item.taglineZh}`,
    cosPath: item.packagePath,
    sizeLabel:
      item.id === "apple-log-restore"
        ? "8.4 MB"
        : item.id === "fujifilm-applelog"
          ? "2.3 MB"
          : item.id === "fujifilm-rec709"
            ? "5.6 MB"
            : item.id === "classic-film-stocks"
              ? "22 MB"
              : item.id === "iwai-shunji"
                ? "13 MB"
                : "120 KB",
    swatch: item.swatch,
    imageUrl: item.imageUrl,
    imageAlt: item.imageAlt,
  })),
  {
    id: "brand-watermarks",
    nameZh: "品牌水印素材",
    nameEn: "Brand Watermarks",
    taglineZh: "21 个相机与胶片品牌 PNG 素材，适合做封面和内容包装。",
    cosPath: "v1/packages/brand-watermarks-v1.zip",
    sizeLabel: "296 KB",
    swatch: "var(--signature-cream)",
    imageUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&h=1200&crop=entropy&q=82",
    imageAlt: "Camera gear on a clean desk",
  },
];

export const TOTAL_LUT_COUNT = LUT_COLLECTIONS.reduce((sum, item) => sum + item.count, 0);

/** 兼容设备 (落地页 logo strip 用) */
export const COMPATIBLE_DEVICES = [
  "iPhone 15 Pro",
  "iPhone 16 / 16 Pro",
  "Apple Log",
  "Rec.709",
  "LumaFusion",
  "DaVinci Resolve",
];
