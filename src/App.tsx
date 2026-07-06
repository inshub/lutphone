import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import LandingPage from "@/pages/LandingPage";
import { Toaster } from "@/components/ui/sonner";

// 下载页按需加载 (非首屏, 减小首屏包体积)
const DownloadPage = lazy(() => import("@/pages/DownloadPage"));
const BlackmagicLutGuidePage = lazy(() => import("@/pages/BlackmagicLutGuidePage"));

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
                <div className="text-body text-muted flex min-h-screen items-center justify-center bg-canvas">
                  加载中…
                </div>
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
                <div className="text-body text-muted flex min-h-screen items-center justify-center bg-canvas">
                  加载中…
                </div>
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
