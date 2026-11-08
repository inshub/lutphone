import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@/App";
import "@/index.css";
import { captureAttribution } from "@/lib/attribution";

captureAttribution();

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// 首页与教程页在构建期已预渲染 (scripts/prerender.js), 直接复用 DOM 做 hydrate;
// 下载页等未预渲染页面仍走客户端渲染。
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
