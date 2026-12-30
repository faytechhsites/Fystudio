import Link from "next/link";
import Header from "@/components/Header";
import { ContactLink, GraphicTile, Media, Section, Statement, Tag, VideoSlot, btn, btnPrimary } from "@/components/ui";
import {
  capabilities, liveProjects as live, pillars, profile, readyAds, readyCarousel, readyPosts, readyStories, readyVideos,
  showGraphics, showVideo, steps, type Project,
} from "@/data/content";

const flat = (p: Project) => p.cover.replace("\n", " ");
const count = (p: Project) => {
  const parts: [number, string][] = [
    [readyCarousel(p).length, "slide"], [readyPosts(p).length, "post"], [readyStories(p).length, "story frame"],
    [readyAds(p).length, "ad"], [readyVideos(p).length, "video"],
  ];
  const text = parts.filter(([n]) => n > 0).map(([n, l]) => `${n} ${l}${n > 1 ? "s" : ""}`).join(", ");
  return text || "Brief, strategy and copy";
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* Hero */}
        <section className="border-b border-line pb-20 pt-14 md:pt-24">
          <div className="wrap">
            <h1 className="rise max-w-[14ch] font-serif text-[clamp(52px,11vw,152px)] leading-[0.92] tracking-tight">
              Ideas, shaped into content that moves people.
            </h1>
            <div className="rise mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end" style={{ animationDelay: "120ms" }}>
              <p className="max-w-[52ch] text-lg text-mute">
                I’m Akpan, Favour Aniefiok, a digital creative who takes an idea from research and strategy through writing, design and video to final delivery. Open to entry-level and junior roles in content, social media and digital marketing.
              </p>
              <div className="flex flex-wrap gap-3">
                <a className={btnPrimary} href="#projects">View selected work</a>
                <a className={btn} href={profile.cv} download="Favour-Akpan-CV.pdf">Download CV</a>
              </div>
            </div>
            <div className={`rise grid grid-cols-3 gap-3 md:gap-5 ${live.length ? "mt-14" : ""}`} style={{ animationDelay: "240ms" }}>
              {live.map((p, i) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} aria-label={`Open the ${flat(p)} case study`}
                  className={`group block ${i === 1 ? "md:translate-y-10" : ""}`}>
                  <Media image={p.image} alt={p.title} tile={p.tile}
                    className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[0.98]">
                    <div className="flex h-full flex-col justify-end p-3 md:p-5">
                      <span className="whitespace-pre-line font-serif text-[clamp(20px,4vw,52px)] leading-[0.95]">{p.cover}</span>
                    </div>
                  </Media>
                </Link>
              ))}
            </div>
            <p className="mt-16 max-w-[62ch] border-l-2 border-acc pl-3 text-xs text-mute md:mt-20">
              Every project here is an independent concept or self-initiated demonstration. None were made for a client or employer, and the brands shown are fictional.
            </p>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <Statement>One creative across the whole pipeline.</Statement>
          <p className="mt-6 max-w-[58ch] text-mute">
            I enjoy the full journey of a piece of content: understanding the audience, finding the angle, writing the words, designing the visuals and cutting the video. I use AI tools to speed up research and drafting, then edit by hand so the final work stays accurate and sounds human.
          </p>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {capabilities.map((c) => (
              <li key={c} className="border-t border-line py-3 text-[15px]">{c}</li>
            ))}
          </ul>
        </Section>

        {/* Projects */}
        {live.length > 0 && (
        <Section id="projects" title="Campaign projects">
          <Statement>Three campaigns, built end to end.</Statement>
          <p className="mt-6 max-w-[58ch] text-mute">Each one moves from research and positioning to finished content and a measurement plan.</p>
          <div className="mt-12">
            {live.map((p, i) => (
              <article key={p.slug} className="grid gap-6 border-t border-line py-10 md:grid-cols-[7fr_5fr] md:gap-14">
                <Link href={`/projects/${p.slug}`} aria-label={`Open the ${flat(p)} case study`} className={`group block ${i % 2 ? "md:order-2" : ""}`}>
                  <Media image={p.image} alt={p.title} tile={p.tile} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[0.98]">
                    <div className="flex h-full flex-col justify-between p-5 md:p-7">
                      <span className="text-xs opacity-80">{p.brand}</span>
                      <span className="whitespace-pre-line font-serif text-[clamp(44px,8vw,96px)] leading-[0.92]">{p.cover}</span>
                    </div>
                  </Media>
                </Link>
                <div>
                  <Tag strong>Independent concept</Tag><Tag>{p.tag}</Tag>
                  <h3 className="mt-3 font-serif text-3xl leading-tight"><Link href={`/projects/${p.slug}`} className="hover:text-acc">{p.title}</Link></h3>
                  <p className="my-3 text-mute">{p.summary}</p>
                  <dl className="mt-5 grid grid-cols-[80px_1fr] gap-x-3 gap-y-1.5 text-sm">
                    <dt className="text-mute">Goal</dt><dd>{p.goal}</dd>
                    <dt className="text-mute">Inside</dt><dd>{count(p)}</dd>
                    <dt className="text-mute">Tools</dt><dd>{p.tools}</dd>
                  </dl>
                  <Link href={`/projects/${p.slug}`} className={`${btn} mt-6`}>View the full campaign</Link>
                </div>
              </article>
            ))}
          </div>
        </Section>
        )}

        {/* Graphics */}
        {showGraphics && (
        <Section id="graphics" title="Social graphics">
          <Statement>Carousels, posts and ads that read at a glance.</Statement>
          <p className="mt-6 max-w-[58ch] text-mute">A preview from each campaign. Open a campaign to see every graphic, story set and ad.</p>
          {live.map((p) => {
            const slides = readyCarousel(p), posts = readyPosts(p), ads = readyAds(p);
            if (!slides.length && !posts.length && !ads.length) return null;
            return (
            <div key={p.slug} className="mt-12">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl">{flat(p)}</h3>
                <Link href={`/projects/${p.slug}`} className="shrink-0 text-sm text-mute underline underline-offset-4 hover:text-acc">See full campaign</Link>
              </div>
              <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4" tabIndex={0} aria-label={`${flat(p)} graphics`}>
                {slides.map((g) => <GraphicTile key={g.label} item={g} textClass="text-xl" className="aspect-[4/5] h-64 shrink-0 snap-start" />)}
                {posts.map((g) => <GraphicTile key={g.text} item={g} textClass="text-xl" className="aspect-square h-64 shrink-0 snap-start" />)}
                {ads.map((g) => <GraphicTile key={g.text} item={g} textClass="text-xl" className="aspect-[1.91/1] h-64 shrink-0 snap-start" />)}
              </div>
            </div>
            );
          })}
        </Section>
        )}

        {/* Video */}
        {showVideo && (
        <Section id="video" title="Short-form video">
          <Statement>Short ads, made with AI and finished by hand.</Statement>
          <p className="mt-6 max-w-[58ch] text-mute">AI-generated clips, edited in CapCut for Reels, TikTok and Shorts. Press play on any clip.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {live.flatMap((p) => readyVideos(p).map((v) => (
              <figure key={`${p.slug}-${v.title}`}>
                <VideoSlot title={v.title} src={v.src} poster={v.poster} label="Add your video in content.ts" />
                <figcaption className="mt-3 text-sm">{v.title}
                  <span className="block text-xs text-mute">{v.meta}</span>
                  <Link href={`/projects/${p.slug}`} className="text-xs text-mute underline underline-offset-4 hover:text-acc">{flat(p)}</Link>
                </figcaption>
              </figure>
            )))}
          </div>
        </Section>
        )}

        {/* Writing */}
        {live.length > 0 && (
        <Section id="writing" title="Writing and copy">
          <Statement>Words with a point of view.</Statement>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {live.flatMap((p) => p.samples.map((s) => (
              <figure key={`${p.slug}-${s.type}`} className="border-t-2 border-fg pt-4">
                <Tag>{s.type}</Tag>
                <blockquote className="my-4 font-serif text-2xl leading-snug">{s.quote}</blockquote>
                <figcaption className="text-sm text-mute">{s.note} <Link href={`/projects/${p.slug}`} className="underline underline-offset-4 hover:text-acc">{flat(p)}</Link></figcaption>
              </figure>
            )))}
          </div>
        </Section>
        )}

        {/* Strategy */}
        <Section id="strategy" title="Content strategy">
          <Statement>A framework before a single post.</Statement>
          <p className="mt-6 max-w-[58ch] text-mute">A sample content-pillar plan from the Slow Mornings concept.</p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="text-mute">
                  <th className="py-3 pr-4 font-medium">Pillar</th><th className="py-3 pr-4 font-medium">Purpose</th>
                  <th className="py-3 pr-4 font-medium">Formats</th><th className="py-3 font-medium">Measure</th>
                </tr>
              </thead>
              <tbody>
                {pillars.map((r) => (
                  <tr key={r.name} className="border-t border-line align-top">
                    <td className="py-4 pr-4 font-serif text-xl">{r.name}</td>
                    <td className="py-4 pr-4">{r.purpose}</td><td className="py-4 pr-4">{r.formats}</td><td className="py-4">{r.measure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Process */}
        <Section id="process" title="Creative process">
          <Statement>From brief to delivery.</Statement>
          <ol className="mt-12 grid gap-0 md:grid-cols-5 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-fg py-5">
                <span className="text-xs text-acc">0{i + 1}</span>
                <h3 className="mb-1.5 mt-2 font-serif text-2xl">{s.title}</h3>
                <p className="text-sm text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <p className="max-w-[14ch] font-serif text-[clamp(44px,8.5vw,112px)] leading-[0.95] tracking-tight">Let’s make something worth sharing.</p>
          <p className="mt-6 max-w-[58ch] text-mute">Available for entry-level and junior roles in content creation, social media, digital marketing and copywriting.</p>
          <div className="mt-12">
            <ContactLink primary href={profile.cv} download="Favour-Akpan-CV.pdf" icon="download" action="Download my CV" detail="PDF" />
            <div className="mt-10 max-w-[720px]">
              <ContactLink href={`mailto:${profile.email}`} icon="mail" action="Send me an email" detail={profile.email} />
              {profile.socials.map((s) => (
                <ContactLink key={s.label} external href={s.href} icon="external" action={`Visit my ${s.label}`} detail={s.detail} />
              ))}
            </div>
          </div>
        </Section>
      </main>
      <footer className="wrap py-8 text-xs text-mute">
        © 2026 Akpan, Favour Aniefiok. All projects are independent concept work.
      </footer>
    </>
  );
}
