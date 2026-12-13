import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LUT_COLLECTIONS, TOTAL_LUT_COUNT } from "@/lib/luts";
import { PRICE } from "@/lib/pricing";

export function FilterGallery({ onBuy }: { onBuy: () => void }) {
  return (
    <section id="filters" className="container-edit section-pad">
      <div className="film-heading">
        <div>
          <p className="film-label">LUT Collection</p>
          <h2>{LUT_COLLECTIONS.length} 个系列，{TOTAL_LUT_COUNT} 款 LUT</h2>
        </div>
        <p>封面为风格示意 · 点击查看清单</p>
      </div>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {LUT_COLLECTIONS.map(lut => (
          <Dialog key={lut.id}>
            <DialogTrigger asChild>
              <button className="group cursor-pointer text-left">
                <span className="relative block aspect-video overflow-hidden rounded-md">
                  <img src={lut.imageUrl} alt="" loading="lazy"
                    className="h-full w-full object-cover object-[70%_center] transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 rounded-full bg-black/65 px-3 py-1 font-mono text-xs text-white">{lut.count} 款</span>
                </span>
                <span className="mt-4 flex items-center justify-between gap-2 font-medium text-ink transition-colors group-hover:text-primary">
                  {lut.nameZh} <ArrowUpRight className="size-5 shrink-0 text-primary" />
                </span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[86svh] grid-rows-[auto_auto_minmax(0,1fr)_auto] sm:max-w-xl">
              <DialogTitle className="pr-8">{lut.nameZh}</DialogTitle>
              <DialogDescription>{lut.taglineZh}</DialogDescription>
              <ul className="divide-y divide-hairline overflow-y-auto overscroll-contain border-y border-hairline" tabIndex={0} aria-label="系列清单">
                {lut.items.map(item => (
                  <li key={item.id} className="py-4 pr-3 text-sm">
                    <strong>{item.nameZh}</strong>
                    <p className="mt-1 leading-relaxed text-muted">{item.taglineZh}</p>
                  </li>
                ))}
              </ul>
              <DialogClose asChild>
                <button className="buy-film" onClick={onBuy}>¥{PRICE} 解锁全库 <ArrowRight size={18} /></button>
              </DialogClose>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  );
}
