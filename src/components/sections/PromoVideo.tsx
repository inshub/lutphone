import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { Play, X } from "lucide-react";

export const PROMO_VIDEO = {
  src1080: "/video/lutphone-promo-1080.mp4",
  src720: "/video/lutphone-promo-720.mp4",
  poster: "/video/lutphone-promo-poster.webp",
  duration: 20,
};

const chapters = [
  { title: "富士胶片", start: 4, image: "fuji" },
  { title: "经典胶片", start: 6, image: "film" },
  { title: "日系电影", start: 8, image: "japan" },
];

export function PromoVideo({ ref }: { ref: Ref<{ play: (start?: number) => void }> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [message, setMessage] = useState("");

  // 在点击事件中直接调用 play，保留移动端浏览器的用户手势。
  function play(start = 0) {
    const video = player.current;
    const modal = dialog.current;
    if (!video || !modal) return;
    setMessage("");
    if (!modal.open) {
      modal.showModal();
      video.muted = false;
    }
    video.currentTime = start;
    video.play().catch(error => {
      if (modal.open && error.name !== "AbortError") {
        setMessage(video.error ? "样片加载失败，请稍后重试" : "请点击播放器中的播放键继续");
      }
    });
  }
  useImperativeHandle(ref, () => ({ play }), []);

  return (
    <section id="video" className="section-pad bg-reel" aria-labelledby="promo-video-title">
      <div className="container-edit">
        <div className="film-heading">
          <div>
            <p className="film-label">Showreel</p>
            <h2 id="promo-video-title">调色样片</h2>
          </div>
          <button type="button" aria-haspopup="dialog" className="buy-film" onClick={() => play()}>
            <Play size={16} fill="currentColor" /> 播放完整样片 · 20 秒
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 md:gap-5">
          {chapters.map(({ title, start, image }) => (
            <button key={image} type="button" aria-haspopup="dialog" aria-label={`从第 ${start} 秒播放${title}`}
              onClick={() => play(start)} className="group cursor-pointer text-left">
              <span className="relative block aspect-[3/4] overflow-hidden rounded-md md:aspect-[5/4]">
                <img src={`/video/${image}.webp`} alt="" loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white transition-colors group-hover:bg-black/60 md:size-14">
                  <Play size={16} fill="currentColor" />
                </span>
              </span>
              <span className="mt-3 flex flex-wrap items-center justify-between gap-1 text-sm text-ink md:text-lg">
                {title}<span className="font-mono text-xs text-muted">00:0{start}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted">样片为风格示意</p>
      </div>
      <dialog ref={dialog} aria-label="调色样片" className="reel-dialog"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => player.current?.pause()}>
        <div>
          <div className="flex items-center justify-between gap-3 pl-2 text-sm">
            <span>调色样片 · 00:20</span>
            <button type="button" aria-label="关闭样片" onClick={() => dialog.current?.close()}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/15">
              <X size={20} />
            </button>
          </div>
          <video ref={player} controls playsInline preload="none" poster={PROMO_VIDEO.poster}
            className="aspect-video w-full bg-black" aria-label="LUTphone 调色样片"
            onPlaying={() => setMessage("")}>
            <source src={PROMO_VIDEO.src720} type="video/mp4" media="(max-width: 767px)" />
            <source src={PROMO_VIDEO.src1080} type="video/mp4" />
          </video>
          {message && <p role="status" className="py-2 text-center text-sm">{message}</p>}
        </div>
      </dialog>
    </section>
  );
}
