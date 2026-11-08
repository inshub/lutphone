import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// 静态部署默认使用相对资源路径, 适配 GitHub Pages 项目页与自定义域名。
export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.VITE_BASE_PATH || "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // SSR 构建 (预渲染) 只需 entry-server, 不需要多页入口与 vendor 分包
    rollupOptions: isSsrBuild
      ? {}
      : {
          input: {
            main: fileURLToPath(new URL("./index.html", import.meta.url)),
            blackmagicLutGuide: fileURLToPath(
              new URL("./blackmagic-camera-lut-guide/index.html", import.meta.url),
            ),
            download: fileURLToPath(new URL("./download/index.html", import.meta.url)),
          },
          output: {
            // vendor 分包: 框架与 UI 库变动少, 独立成 chunk 利于浏览器长期缓存,
            // 业务代码变更时回访者无需重下这些稳定的第三方库。
            // 用函数形式(对象字面量在当前 Rollup 类型下不被接受)按包名归类。
            manualChunks(id) {
              if (!id.includes("node_modules")) return undefined;
              const sub = id.split("node_modules").pop() || "";
              if (
                sub.startsWith("/react/") ||
                sub.startsWith("/react-dom/") ||
                sub.startsWith("/react-router")
              ) {
                return "vendor-react";
              }
              if (
                sub.startsWith("/@radix-ui") ||
                sub.startsWith("/lucide-react") ||
                sub.startsWith("/sonner") ||
                sub.startsWith("/class-variance-authority") ||
                sub.startsWith("/clsx") ||
                sub.startsWith("/tailwind-merge")
              ) {
                return "vendor-ui";
              }
              return undefined;
            },
          },
        },
  },
}));
