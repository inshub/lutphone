/**
 * Unsplash 响应式图片: 基于原 URL 生成 srcSet, 让手机只下载需要的宽度。
 * 非 Unsplash 地址原样返回 (srcSet 为 undefined)。
 */
export function unsplashSrcSet(url: string, widths: number[] = [480, 720, 960, 1280]) {
  if (!url.includes("images.unsplash.com")) return undefined;
  return widths
    .map((w) => {
      const u = new URL(url);
      const origW = Number(u.searchParams.get("w"));
      const origH = Number(u.searchParams.get("h"));
      u.searchParams.set("w", String(w));
      if (origW && origH) u.searchParams.set("h", String(Math.round((w * origH) / origW)));
      return `${u.toString()} ${w}w`;
    })
    .join(", ");
}
