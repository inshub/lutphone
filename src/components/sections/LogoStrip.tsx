export function LogoStrip() {
  return (
    <section aria-label="兼容软件" className="border-y border-hairline bg-reel">
      <ul className="container-edit flex flex-wrap items-center justify-center gap-x-7 gap-y-3 py-8 text-sm font-medium tracking-tight text-muted md:justify-between md:text-lg">
        {["剪映专业版", "Blackmagic Camera", "LumaFusion", "DaVinci Resolve", "Final Cut Pro"].map(app => (
          <li key={app}>{app}</li>
        ))}
      </ul>
    </section>
  );
}
