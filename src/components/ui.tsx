import Image from "next/image";
import { tileClass, type Graphic, type TileKey } from "@/data/content";

export const btn =
  "inline-block border border-fg px-5 py-3 text-sm font-medium transition-colors hover:border-acc hover:bg-acc hover:text-acc-fg";
export const btnPrimary = `${btn} bg-fg text-bg`;

export function Section({ id, title, children, tight }: { id: string; title: string; children: React.ReactNode; tight?: boolean }) {
  return (
    <section id={id} className={`border-b border-line ${tight ? "py-12 md:py-16" : "py-20 md:py-28"}`}>
      <div className="wrap md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
        <h2 className="mb-8 text-sm font-medium text-mute md:sticky md:top-20 md:mb-0 md:self-start">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Statement({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[20ch] font-serif text-[clamp(36px,5.5vw,68px)] leading-[1.02] tracking-tight">{children}</p>;
}

export function Tag({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <span className={`mb-1.5 mr-1.5 inline-block border px-2.5 py-1 text-xs ${strong ? "border-acc text-acc" : "border-line text-mute"}`}>
      {children}
    </span>
  );
}

/** Shows a real image if `image` is set, otherwise a coloured placeholder tile with `children`. */
export function Media({
  image, alt, tile, className = "", children,
}: { image?: string; alt: string; tile: TileKey; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden ${image ? "" : tileClass[tile]} ${className}`}>
      {image ? <Image src={image} alt={alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /> : children}
    </div>
  );
}

export function VideoSlot({ title, src, poster, label }: { title: string; src?: string; poster?: string; label: string }) {
  return (
    <div className="relative flex aspect-[9/16] items-center justify-center overflow-hidden bg-card p-5 text-center">
      {src ? (
        <video controls playsInline preload="metadata" poster={poster} src={src} aria-label={title}
          className="absolute inset-0 h-full w-full bg-black object-cover" />
      ) : (
        <div className="text-sm text-mute">
          <p className="mb-1 font-serif text-2xl text-fg">{title}</p>
          {label}
        </div>
      )}
    </div>
  );
}

type IconKey = "mail" | "download" | "external";

const icons: Record<IconKey, React.ReactNode> = {
  mail: (<><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></>),
  download: (<><path d="M12 3v12m0 0-4-4m4 4 4-4" /><path d="M4 20h16" /></>),
  external: (<><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5H5V6h5" /></>),
};

/** Contact links: one solid button for the main action, then clean rows with an icon that nudges on hover. */
export function ContactLink({
  href, action, detail, icon, download, external, primary,
}: { href: string; action: string; detail: string; icon: IconKey; download?: string; external?: boolean; primary?: boolean }) {
  const extra = {
    ...(download ? { download } : {}),
    ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  };
  const svg = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">{icons[icon]}</svg>
  );

  if (primary) {
    return (
      <a href={href} {...extra}
        className="group inline-flex items-center gap-4 bg-fg px-7 py-4 text-bg transition-colors hover:bg-acc hover:text-acc-fg">
        <span className="font-medium">{action}</span>
        <span className="text-sm opacity-70">{detail}</span>
        {svg}
      </a>
    );
  }
  return (
    <a href={href} {...extra}
      className="group flex items-center justify-between gap-4 border-t border-line py-5 transition-colors last:border-b hover:text-acc">
      <span className="font-serif text-2xl md:text-3xl">{action}</span>
      <span className="flex min-w-0 items-center gap-4">
        <span className="hidden truncate text-sm text-mute underline decoration-line underline-offset-4 transition-colors group-hover:decoration-acc sm:block">{detail}</span>
        {svg}
      </span>
    </a>
  );
}

/** A graphic (slide, post, story or ad). Shows the real image if set, else a coloured tile with the text. */
export function GraphicTile({ item, className = "", textClass = "text-2xl" }: { item: Graphic; className?: string; textClass?: string }) {
  return (
    <Media image={item.image} alt={item.text} tile={item.tile} className={className}>
      <div className="flex h-full flex-col justify-between p-4 md:p-5">
        <span className="text-xs opacity-75">{item.label}</span>
        <span className={`font-serif leading-[1.05] ${textClass}`}>{item.text}</span>
        {item.cta ? <span className="mt-3 self-start border-b border-current pb-0.5 text-xs">{item.cta}</span> : null}
      </div>
    </Media>
  );
}

export function SubHead({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 mt-10 text-sm font-medium text-mute first:mt-0">{children}</h3>;
}
