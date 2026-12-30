import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { GraphicTile, Media, Section, SubHead, Tag, VideoSlot, btn, btnPrimary } from "@/components/ui";
import { getProject, liveProjects, profile, readyAds, readyCarousel, readyPosts, readyStories, readyVideos } from "@/data/content";

export const dynamicParams = false; // unpublished campaigns give a 404

export function generateStaticParams() {
  return liveProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.title} | Akpan, Favour Aniefiok`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.published) notFound();
  const next = liveProjects[(liveProjects.findIndex((x) => x.slug === slug) + 1) % liveProjects.length];
  const slides = readyCarousel(p), posts = readyPosts(p), stories = readyStories(p), ads = readyAds(p), vids = readyVideos(p);
  const hasGraphics = slides.length + posts.length + stories.length + ads.length > 0;

  return (
    <>
      <Header />
      <main id="top">
        <section className="border-b border-line pb-14 pt-10 md:pt-16">
          <div className="wrap">
            <Link href="/#projects" className="text-sm text-mute underline underline-offset-4 hover:text-acc">Back to all projects</Link>
            <div className="mt-8"><Tag strong>Independent concept</Tag><Tag>{p.tag}</Tag><Tag>{p.brand}</Tag></div>
            <h1 className="rise mt-4 max-w-[16ch] font-serif text-[clamp(44px,8vw,112px)] leading-[0.95] tracking-tight">{p.title}</h1>
            <p className="rise mt-6 max-w-[56ch] text-lg text-mute" style={{ animationDelay: "120ms" }}>{p.summary}</p>
            <dl className="rise mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: "200ms" }}>
              {[["Goal", p.goal], ["Audience", p.audience], ["Scope", p.scope], ["Tools", p.tools]].map(([k, v]) => (
                <div key={k}><dt className="text-mute">{k}</dt><dd className="mt-1">{v}</dd></div>
              ))}
            </dl>
            <Media image={p.image} alt={p.title} tile={p.tile} className="mt-12 aspect-[16/9]">
              <div className="flex h-full flex-col justify-between p-6 md:p-10">
                <span className="text-xs opacity-80">{p.brand}</span>
                <span className="whitespace-pre-line font-serif text-[clamp(56px,12vw,160px)] leading-[0.9]">{p.cover}</span>
              </div>
            </Media>
          </div>
        </section>

        <Section id="brief" title="The brief" tight>
          <p className="max-w-[60ch] text-lg">{p.brief}</p>
          <SubHead>Approach</SubHead>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {p.approach.map((a) => <li key={a} className="border-t border-line py-3 text-[15px]">{a}</li>)}
          </ul>
        </Section>

        <Section id="pillars" title="Content pillars" tight>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.pillars.map((x) => (
              <div key={x.name} className="border-t-2 border-fg pt-4">
                <h3 className="font-serif text-2xl">{x.name}</h3>
                <p className="mt-1 text-sm text-mute">{x.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {hasGraphics && (
          <Section id="graphics" title="Graphics" tight>
            {slides.length > 0 && (
              <>
                <SubHead>Carousel: {p.carousel.title}</SubHead>
                <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label="Carousel slides">
                  {slides.map((g) => <GraphicTile key={g.label} item={g} className="aspect-[4/5] w-[min(260px,70vw)] shrink-0 snap-start" />)}
                </div>
              </>
            )}
            {posts.length > 0 && (
              <>
                <SubHead>Image posts</SubHead>
                <div className="grid gap-4 sm:grid-cols-3">
                  {posts.map((g) => <GraphicTile key={g.text} item={g} textClass="text-xl" className="aspect-square" />)}
                </div>
              </>
            )}
            {stories.length > 0 && (
              <>
                <SubHead>Story set</SubHead>
                <div className="grid max-w-[560px] grid-cols-3 gap-3">
                  {stories.map((g) => <GraphicTile key={g.text} item={g} textClass="text-lg" className="aspect-[9/16]" />)}
                </div>
              </>
            )}
            {ads.length > 0 && (
              <>
                <SubHead>Ad creative</SubHead>
                <div className="grid gap-4 sm:grid-cols-2">
                  {ads.map((g) => <GraphicTile key={g.text} item={g} className="aspect-[1.91/1]" />)}
                </div>
              </>
            )}
          </Section>
        )}

        {vids.length > 0 && (
          <Section id="video" title="Short-form video" tight>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {vids.map((v) => (
                <figure key={v.title}>
                  <VideoSlot title={v.title} src={v.src} poster={v.poster} label="" />
                  <figcaption className="mt-3 text-sm">{v.title}<span className="block text-xs text-mute">{v.meta}</span></figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}

        <Section id="writing" title="Copywriting" tight>
          <div className="grid gap-8 md:grid-cols-2">
            {p.samples.map((s) => (
              <figure key={s.type} className="border-t-2 border-fg pt-4">
                <Tag>{s.type}</Tag>
                <blockquote className="my-4 font-serif text-2xl leading-snug">{s.quote}</blockquote>
                <figcaption className="text-sm text-mute">{s.note}</figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section id="measure" title="Measurement plan" tight>
          <p className="max-w-[60ch] text-mute">What I would track if this ran for real. These are planned measures for a concept, not results.</p>
          <ul className="mt-6 max-w-[720px]">
            {p.kpis.map((k) => <li key={k} className="border-t border-line py-3 last:border-b">{k}</li>)}
          </ul>
        </Section>

        {liveProjects.length > 1 && (
        <section className="py-20 md:py-28">
          <div className="wrap flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="text-sm text-mute">Next campaign</p>
              <Link href={`/projects/${next.slug}`} className="mt-2 block font-serif text-[clamp(36px,6vw,72px)] leading-none hover:text-acc">{next.cover.replace("\n", " ")}</Link>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/projects/${next.slug}`} className={btn}>View next campaign</Link>
              <a href={profile.cv} download="Favour-Akpan-CV.pdf" className={btnPrimary}>Download CV</a>
            </div>
          </div>
        </section>
        )}
      </main>
      <footer className="wrap py-8 text-xs text-mute">© 2026 Akpan, Favour Aniefiok. All projects are independent concept work.</footer>
    </>
  );
}
