import { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";

/** 宣传片资源 (public/video), 手机走 720p, 桌面走 1080p */
export const PROMO_VIDEO = {
  src1080: "/video/lutphone-promo-1080.mp4",
  src720: "/video/lutphone-promo-720.mp4",
  poster: "/video/lutphone-promo-poster.webp",
  duration: 20,
};

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/**
 * 20 秒宣传片
 * ------------------------------------------------------------------
 * 进入视口自动静音循环播放 (离开即暂停, 不白耗流量);
 * 开启了"减少动态效果"或省流量模式时不自动播放, 显示封面 + 播放按钮。
 * 首次开声音会从头播放, 保证用户听到完整片子。
 * preload="none": 不进入视口不下载任何视频数据, 不影响首屏。
 */
export function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  // 用户手动暂停后, 滚动回来不再自动播放
  const userPausedRef = useRef(false);
  const unmutedOnceRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    );
    const autoplay = !reduceMotion && !saveData;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (autoplay && !userPausedRef.current) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
    if (!next && !unmutedOnceRef.current) {
      unmutedOnceRef.current = true;
      video.currentTime = 0;
    }
    if (!next && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    }
  };

  const enterFullscreen = () => {
    const video = videoRef.current as FullscreenVideo | null;
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.(); // iOS Safari
  };

  const ctrlBtn =
    "flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/70 active:scale-95";

  return (
    <section id="video" className="section-pad bg-canvas" aria-labelledby="promo-video-title">
      <div className="container-edit">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
          <p className="eyebrow mb-4">20 秒看懂</p>
          <h2 id="promo-video-title" className="text-display-md text-ink">
            从灰蒙蒙的原片，
            <br className="md:hidden" />
            到想发的成片
          </h2>
          <p className="text-title-md text-muted mt-4 leading-relaxed">
            Apple Log 还原、富士胶片模拟、日系电影色，一段视频看完整个流程。
          </p>
        </div>

        <div
          ref={frameRef}
          className="border-hairline bg-surface-dark relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-lg border shadow-sm"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 block h-full w-full cursor-pointer object-cover"
            poster={PROMO_VIDEO.poster}
            preload="none"
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-label="LUTphone 宣传片：Apple Log 原片经 LUT 调色后的前后对比"
            onClick={togglePlay}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              setProgress(v.duration ? v.currentTime / v.duration : 0);
            }}
          >
            <source src={PROMO_VIDEO.src720} type="video/mp4" media="(max-width: 767px)" />
            <source src={PROMO_VIDEO.src1080} type="video/mp4" />
          </video>

          {/* 未播放时的大播放按钮 */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label="播放宣传片"
            tabIndex={playing ? -1 : 0}
            className={cn(
              "absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-white/92 text-ink shadow-lg transition duration-200 hover:scale-105 md:size-20",
              playing ? "pointer-events-none scale-90 opacity-0" : "opacity-100",
            )}
          >
            <Play className="ml-1 size-7 fill-current md:size-8" />
          </button>

          {/* 控制条 */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 md:p-4">
            {/* 未播放时中央已有大播放按钮, 角落按钮隐藏避免重复 */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "暂停" : "播放"}
              tabIndex={playing ? 0 : -1}
              className={cn(ctrlBtn, !playing && "pointer-events-none opacity-0")}
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="ml-0.5 size-4 fill-current" />}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "打开声音" : "静音"}
                aria-pressed={!muted}
                className={cn(ctrlBtn, muted && "w-auto gap-1.5 px-3.5 text-sm font-medium")}
              >
                {muted ? (
                  <>
                    <VolumeX className="size-4" />
                    <span>开声音</span>
                  </>
                ) : (
                  <Volume2 className="size-4" />
                )}
              </button>
              <button type="button" onClick={enterFullscreen} aria-label="全屏播放" className={ctrlBtn}>
                <Maximize className="size-4" />
              </button>
            </div>
          </div>

          {/* 进度条 */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15" aria-hidden>
            <div className="bg-white/85 h-full origin-left" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>

        <p className="text-muted mx-auto mt-3 max-w-5xl text-center text-xs">
          视频中画面为调色风格示意，实际效果以你的素材为准
        </p>
      </div>
    </section>
  );
}
