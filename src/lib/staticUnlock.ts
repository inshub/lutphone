import { STATIC_UNLOCK_CONFIG } from "@/generated/static-entitlements";
import type { AssetsResponse, LutAssetItem, RedeemResponse } from "@/lib/types";

interface StaticPayload {
  version: number;
  generatedAt: string;
  assets: LutAssetItem[];
}

interface StoredAccess {
  token: string;
  redeemedAt: string;
  generatedAt: string;
  assets: LutAssetItem[];
}

const STATIC_ACCESS_KEY = "lutphone:static-access";
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function normalizeCardKey(value: string) {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

function fromBase64Url(value: string): ArrayBuffer {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = window.atob(normalized + padding);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

async function cardIdOf(cardKey: string) {
  const digest = await window.crypto.subtle.digest("SHA-256", textEncoder.encode(cardKey));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}

async function deriveKey(cardKey: string, salt: ArrayBuffer) {
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    textEncoder.encode(cardKey),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: STATIC_UNLOCK_CONFIG.kdf.iterations,
      hash: STATIC_UNLOCK_CONFIG.kdf.hash,
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

function readStoredAccess(): StoredAccess | null {
  const raw = window.localStorage.getItem(STATIC_ACCESS_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredAccess;
    if (!parsed.token || !Array.isArray(parsed.assets)) return null;
    if (parsed.generatedAt !== STATIC_UNLOCK_CONFIG.generatedAt) {
      window.localStorage.removeItem(STATIC_ACCESS_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredAccess(access: StoredAccess) {
  window.localStorage.setItem(STATIC_ACCESS_KEY, JSON.stringify(access));
}

export async function unlockStaticCardKey(cardKeyInput: string): Promise<RedeemResponse> {
  const cardKey = normalizeCardKey(cardKeyInput);
  if (!cardKey) throw new Error("请输入卡密。");
  if (!STATIC_UNLOCK_CONFIG.cards.length) {
    throw new Error("卡密清单未配置，请确认部署环境变量。");
  }

  const cardId = await cardIdOf(cardKey);
  const card = STATIC_UNLOCK_CONFIG.cards.find((item) => item.id === cardId);
  if (!card) throw new Error("卡密无效，请检查后重试。");

  try {
    const key = await deriveKey(cardKey, fromBase64Url(card.salt));
    const decrypted = await window.crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: fromBase64Url(card.iv),
        tagLength: STATIC_UNLOCK_CONFIG.cipher.tagLength,
      },
      key,
      fromBase64Url(card.ciphertext),
    );
    const payload = JSON.parse(textDecoder.decode(decrypted)) as StaticPayload;
    if (payload.version !== 1 || !Array.isArray(payload.assets)) {
      throw new Error("INVALID_PAYLOAD");
    }

    const existing = readStoredAccess();
    const token = `STATIC-${card.id}`;
    const alreadyRedeemed = existing?.token === token;
    const redeemedAt = alreadyRedeemed ? existing.redeemedAt : new Date().toISOString();
    const access = {
      token,
      redeemedAt,
      generatedAt: STATIC_UNLOCK_CONFIG.generatedAt,
      assets: payload.assets,
    };
    writeStoredAccess(access);

    return {
      ...access,
      alreadyRedeemed,
      message: alreadyRedeemed ? "该卡密已在本机解锁，已为你重新打开下载。" : "卡密解锁成功，全部 LUTs 已解锁。",
    };
  } catch {
    throw new Error("卡密无效，请检查后重试。");
  }
}

export function loadStoredStaticAssets(): AssetsResponse | null {
  return readStoredAccess();
}

export function clearStoredStaticAccess() {
  window.localStorage.removeItem(STATIC_ACCESS_KEY);
}
