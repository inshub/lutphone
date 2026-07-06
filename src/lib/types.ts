/** 卡密解锁返回的单个 LUT 资产 */
export interface LutAssetItem {
  id: string;
  nameEn: string;
  nameZh: string;
  cosPath: string;
  sizeLabel: string;
  /** 完整下载链接 (构建期写入加密清单) */
  url: string;
}

/** 卡密解锁响应 */
export interface RedeemResponse {
  token: string;
  alreadyRedeemed: boolean;
  redeemedAt: string;
  assets: LutAssetItem[];
  message: string;
}

/** 本机已解锁资产响应 */
export interface AssetsResponse {
  token: string;
  redeemedAt: string;
  assets: LutAssetItem[];
}

/** localStorage 中保存的下载令牌 key */
export const DOWNLOAD_TOKEN_KEY = "lutphone:download-token";
