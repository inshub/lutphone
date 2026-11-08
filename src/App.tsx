import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import LandingPage from "@/pages/LandingPage";
import { Toaster } from "@/components/ui/sonner";

// 下载页按需加载 (非首屏, 减小首屏包体积)
const DownloadPage = lazy(() => import("@/pages/DownloadPage"));
const BlackmagicLutGuidePage = lazy(() => import("@/pages/BlackmagicLutGuidePage"));

/** 懒加载页面的占位: 导航高度 + 标题/段落骨架, 避免白屏与布局跳动 */
function PageSkeleton() {
  return (
    <div className="min-h-screen bg-canvas" aria-busy="true" aria-label="页面加载中">
      <div className="border-hairline h-16 border-b" />
      <div className="container-edit animate-pulse py-16">
        <div className="bg-surface-soft h-4 w-24 rounded" />
        <div className="bg-surface-soft mt-6 h-10 w-2/3 max-w-md rounded" />
        <div className="bg-surface-soft mt-4 h-4 w-full max-w-xl rounded" />
        <div className="bg-surface-soft mt-2 h-4 w-5/6 max-w-lg rounded" />
        <div className="bg-surface-soft mt-10 aspect-[16/9] w-full rounded-lg" />
      </div>
    </div>
  );
}

function HashScroller() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
  }, [hash, pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <HashScroller />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/download"
          element={
            <Suspense
              fallback={
                <PageSkeleton />
              }
            >
              <DownloadPage />
            </Suspense>
          }
        />
        <Route
          path="/blackmagic-camera-lut-guide"
          element={
            <Suspense
              fallback={
                <PageSkeleton />
              }
            >
              <BlackmagicLutGuidePage />
            </Suspense>
          }
        />
        {/* 兜底: 未知路径回首页 */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
      <Toaster />
    </>
  );
}
