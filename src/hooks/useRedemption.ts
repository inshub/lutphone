import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import {
  DOWNLOAD_TOKEN_KEY,
  type AssetsResponse,
  type LutAssetItem,
  type RedeemResponse,
} from "@/lib/types";
import {
  clearStoredStaticAccess,
  loadStoredStaticAssets,
  unlockStaticCardKey,
} from "@/lib/staticUnlock";
import { buildProductUrl, recordEvent } from "@/lib/attribution";

/**
 * 静态卡密解锁 hook
 * ------------------------------------------------------------------
 * 流程: 用户输入卡密 -> 浏览器本地解密构建期生成的资产清单 -> 保存本机解锁状态。
 */
export interface RedemptionState {
  /** 资产清单 (解锁成功后填充) */
  assets: LutAssetItem[];
  /** 解锁后的下载令牌 */
  token: string | null;
  /** 正在解锁中 */
  redeeming: boolean;
  /** 弹窗开关 */
  open: boolean;
}

export function useRedemption(onRedeemed?: (res: RedeemResponse) => void) {
  const [open, setOpen] = useState(false);
  const [redeeming, setRedeeming] = useState(false);
  /** 解锁失败原因: 在弹窗输入框下方就地展示, 比 toast 更不容易错过 */
  const [error, setError] = useState<string | null>(null);
  const [assets, setAssets] = useState<LutAssetItem[]>([]);
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(DOWNLOAD_TOKEN_KEY);
  });

  // 卡密商品页 URL (可通过 Vite 环境变量覆盖, 否则用后端默认)
  const productUrl = useMemo(
    () =>
      buildProductUrl(import.meta.env.VITE_CARD_PRODUCT_URL || "https://shop.lifemap.ren/products/apple-lut"),
    [],
  );

  const openRedeem = useCallback(() => {
    setError(null);
    setOpen(true);
  }, []);
  const clearError = useCallback(() => setError(null), []);

  const redeem = useCallback(
    async (cardKey: string) => {
      if (!cardKey.trim()) {
        setError("请先粘贴购买后收到的卡密。");
        return;
      }
      setError(null);
      setRedeeming(true);
      try {
        const res = await unlockStaticCardKey(cardKey);

        // 持久化令牌, 用户下次访问 /download 无需重新输入
        window.localStorage.setItem(DOWNLOAD_TOKEN_KEY, res.token);
        setToken(res.token);
        setAssets(res.assets);
        recordEvent("card_redeemed");

        if (res.alreadyRedeemed) {
          toast.message("该卡密已在本机解锁，已为你重新打开下载。");
        } else {
          toast.success("卡密解锁成功，全部 LUTs 已解锁！");
        }

        setOpen(false);
        onRedeemed?.(res);
      } catch (error) {
        const message = (error as Error).message;
        const friendly = /卡密|无效|已被使用|不可用/.test(message)
          ? message
          : "卡密解锁失败，请检查是否完整复制后重试。";
        setError(friendly);
      } finally {
        setRedeeming(false);
      }
    },
    [onRedeemed],
  );

  /** 凭已存令牌拉取资产清单 (/download 页初始化用) */
  const loadAssets = useCallback(async (): Promise<AssetsResponse | null> => {
    if (!token) return null;
    const stored = loadStoredStaticAssets();
    if (!stored || stored.token !== token) {
      window.localStorage.removeItem(DOWNLOAD_TOKEN_KEY);
      setToken(null);
      return null;
    }
    return stored;
  }, [token]);

  /** 清除本地令牌 (用于"换一个卡密"场景) */
  const clearToken = useCallback(() => {
    window.localStorage.removeItem(DOWNLOAD_TOKEN_KEY);
    clearStoredStaticAccess();
    setToken(null);
    setAssets([]);
  }, []);

  return {
    open,
    setOpen,
    redeeming,
    error,
    clearError,
    assets,
    token,
    productUrl,
    openRedeem,
    redeem,
    loadAssets,
    clearToken,
  };
}
