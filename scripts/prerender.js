/**
 * 构建后预渲染 (SSG)
 * ------------------------------------------------------------------
 * 1. 读取 dist-ssr/entry-server.js (由 `vite build --ssr` 产出)
 * 2. 把每个可索引页面渲染成 HTML, 注入 dist 中对应 index.html 的 #root
 * 3. 注入 JSON-LD 结构化数据, 重写 sitemap.xml 的 lastmod
 * 4. 清理 dist-ssr
 * 浏览器端 main.tsx 检测到 #root 已有内容时走 hydrateRoot。
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const SSR_DIR = path.join(ROOT, "dist-ssr");
const SITE = "https://lut.inshub.cn";

const ROUTES = [
  { url: "/", file: "index.html", priority: "1.0", changefreq: "weekly" },
  {
    url: "/blackmagic-camera-lut-guide/",
    file: "blackmagic-camera-lut-guide/index.html",
    priority: "0.8",
    changefreq: "monthly",
  },
];

const { render, jsonLd } = await import(
  pathToFileURL(path.join(SSR_DIR, "entry-server.js")).href
);

for (const route of ROUTES) {
  const filePath = path.join(DIST, route.file);
  const template = await fs.readFile(filePath, "utf8");
  const appHtml = await render(route.url);

  if (!template.includes('<div id="root"></div>')) {
    throw new Error(`[prerender] ${route.file} 缺少空的 <div id="root"></div>`);
  }

  const ld = jsonLd(route.url);
  const ldTag = Object.keys(ld).length
    ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n  </head>`
    : "</head>";

  const html = template
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
    .replace("</head>", () => ldTag);

  await fs.writeFile(filePath, html);
  console.log(`[prerender] ${route.url} -> dist/${route.file} (${(appHtml.length / 1024).toFixed(1)} KB)`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${SITE}${r.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
).join("\n")}
</urlset>
`;
await fs.writeFile(path.join(DIST, "sitemap.xml"), sitemap);
console.log(`[prerender] sitemap.xml lastmod=${today}`);

await fs.rm(SSR_DIR, { recursive: true, force: true });
