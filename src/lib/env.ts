/**
 * 识别国内 App 内置浏览器 (微信 / QQ / 小红书 / 抖音 / 微博 / 钉钉 / 飞书)。
 * 这些 WebView 普遍拦截 zip 下载, 且 localStorage 可能被清理。
 * 仅在 effect 中调用, 避免预渲染与 hydrate 结果不一致。
 */
export function isInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /MicroMessenger|QQ\/|xhsdiscover|XiaoHongShu|aweme|Weibo|DingTalk|Lark|Feishu/i.test(
    navigator.userAgent,
  );
}
