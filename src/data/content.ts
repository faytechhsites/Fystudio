/* ==========================================================
   ALL SITE CONTENT LIVES HERE.
   Edit text, links and file paths in this file.
   Image/video paths point to /public/assets/... (see README).
   Leave `image`, `src` and `poster` out until the file exists.
   Each project below becomes its own page at /projects/<slug>.

   SHOW / HIDE RULES (automatic):
   - A campaign shows only if `published: true`.
   - A single post, ad or video shows only once it has a real file
     (`image:` for graphics, `src:` for videos). No file = hidden.
   - A carousel or a story set shows only when EVERY slide/frame has an image.
   - A whole section (Graphics, Video) and its menu link disappear
     when nothing in it is ready, and return as soon as you add a file.
   ========================================================== */

export type TileKey = "t1" | "t2" | "t3" | "t4" | "t5";

// Full class names are listed so Tailwind can detect them
export const tileClass: Record<TileKey, string> = {
  t1: "bg-t1 text-t1-fg",
  t2: "bg-t2 text-t2-fg",
  t3: "bg-t3 text-t3-fg",
  t4: "bg-t4 text-t4-fg",
  t5: "bg-t5 text-t5-fg",
};

export type Graphic = {
  label: string;
  text: string;
  tile: TileKey;
  image?: string;
  cta?: string;
};
export type Video = {
  title: string;
  meta: string;
  src?: string;
  poster?: string;
};
export type Sample = { type: string; quote: string; note: string };
export type Project = {
  slug: string;
  published: boolean;
  title: string;
  cover: string;
  brand: string;
  tag: string;
  summary: string;
  goal: string;
  audience: string;
  scope: string;
  tools: string;
  tile: TileKey;
  image?: string;
  brief: string;
  approach: string[];
  pillars: { name: string; text: string }[];
  carousel: { title: string; slides: Graphic[] };
  posts: Graphic[];
  stories: Graphic[];
  ads: Graphic[];
  videos: Video[];
  samples: Sample[];
  kpis: string[];
};

export const profile = {
  name: "Akpan, Favour Aniefiok",
  short: "Favour Akpan",
  email: "akpanfayvor@gmail.com",
  cv: "/assets/cv/Aniefiok_Favour_Akpan_CV.pdf",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/favour-akpan-engineer/",
      detail: "linkedin.com/in/favour-akpan",
    },
    // {
    //   label: "Instagram",
    //   href: "https://www.instagram.com/",
    //   detail: "@your.handle",
    // },
    // {
    //   label: "TikTok",
    //   href: "https://www.tiktok.com/",
    //   detail: "@your.handle",
    // },
  ],
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Graphics", href: "/#graphics" },
  { label: "Video", href: "/#video" },
  { label: "Writing", href: "/#writing" },
  { label: "Strategy", href: "/#strategy" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export const capabilities = [
  "Content creation and writing",
  "Copywriting and proofreading",
  "Social media content development",
  "Canva graphic design",
  "Short-form video editing",
  "Content research and development",
  "AI-assisted content production",
  "Website design and creative presentation",
  "Microsoft Office and content organisation",
];

export const projects: Project[] = [
  {
    slug: "slow-mornings",
    published: true, // true = campaign is shown on the site. false = hidden everywhere.
    title: "Slow Mornings: a ritual-led coffee launch",
    cover: "Slow\nMornings",
    brand: "Kora Coffee, a fictional brand",
    tag: "Social campaign",
    tile: "t1",
    summary:
      "A four-week Instagram and TikTok campaign positioning a fictional roaster around calm, unhurried starts instead of caffeine hype.",
    goal: "Build awareness with young professionals",
    audience: "Busy professionals aged 22 to 35",
    scope: "Research, pillars, graphics, reels, copy",
    tools: "Canva, CapCut, AI video tools, Google Docs",
    // image: "/assets/images/projects/slow-mornings-cover.jpg",
    brief:
      "Kora Coffee is a fictional specialty roaster entering a market full of loud, energy-driven coffee messaging. The brief was to introduce the brand to young professionals who already feel rushed, without copying the usual hype.",
    approach: [
      "Reviewed how competing coffee brands talk and found most sell speed and energy.",
      "Positioned Kora around calm and ritual, so the product is a moment rather than a boost.",
      "Built four content pillars and a four-week plan with one reel each week.",
      "Created a simple Canva kit so every post feels like the same brand.",
    ],
    pillars: [
      { name: "Ritual", text: "Show the cup inside a calm morning." },
      { name: "Craft", text: "Explain the roast and the origin simply." },
      { name: "Community", text: "Ask people for their own morning habits." },
      { name: "Offer", text: "Invite a first order with the starter pack." },
    ],
    carousel: {
      title: "Four ways to slow your morning",
      slides: [
        {
          label: "Slide 1",
          text: "Four ways to slow your morning.",
          tile: "t1",
          image: "/assets/images/carousels/sm-1.png",
        },
        {
          label: "Slide 2",
          text: "Start before your phone does.",
          tile: "t5",
          image: "/assets/images/carousels/sm-2.png",
        },
        {
          label: "Slide 3",
          text: "Make the cup your first task.",
          tile: "t1",
          image: "/assets/images/carousels/sm-3.png",
        },
        {
          label: "Slide 4",
          text: "Sit down for the first sip.",
          tile: "t5",
          image: "/assets/images/carousels/sm-4.png",
        },
        {
          label: "Slide 5",
          text: "Save the rush for later.",
          tile: "t1",
          image: "/assets/images/carousels/sm-5.png",
        },
      ],
    },
    posts: [
      {
        label: "Quote post",
        text: "Slow is a choice you make before 8am.",
        tile: "t1",
        image: "/assets/images/posts/smpost-1.png",
      },
      {
        label: "Product post",
        text: "Medium roast. No rush.",
        tile: "t5",
        image: "/assets/images/posts/smpost-2.jpg",
      },
      {
        label: "Question post",
        text: "What’s your first-sip ritual?",
        tile: "t2",
        image: "/assets/images/posts/smpost-3.png",
      },
    ],
    stories: [
      {
        label: "Poll",
        text: "Milk or black?",
        tile: "t1",
        image: "/assets/images/stories/sm-story1.png",
      },
      {
        label: "Behind the roast",
        text: "Day one in the roastery.",
        tile: "t5",
      },
      { label: "Link story", text: "Try the starter pack.", tile: "t2" },
    ],
    ads: [
      {
        label: "Feed ad",
        text: "Your first cup, unrushed.",
        tile: "t1",
        cta: "Shop the roast",
        image: "/assets/images/ads/sm-ad.png",
      },
    ],
    videos: [
      {
        title: "Launch reel",
        meta: "20 seconds. AI-generated clips, edited in CapCut.",
        src: "/assets/video/sm-video.mp4",
        poster: "/assets/video/posters/sm-poster.png",
      },
      {
        title: "Pour-over ritual",
        meta: "15 seconds. AI-generated clips, edited in CapCut.",
      },
    ],
    samples: [
      {
        type: "Instagram caption",
        quote:
          "Before the emails, before the noise, there’s a cup that asks nothing of you.",
        note: "Warm, quiet, confident.",
      },
      {
        type: "Welcome email subject",
        quote: "Your first cup is on its way. Take your time.",
        note: "Preview line: Here’s how to make the morning slower.",
      },
    ],
    kpis: [
      "Reel views and completion rate each week",
      "Saves per carousel",
      "Link clicks to the starter pack",
      "Comments on the ritual question posts",
    ],
  },
  {
    slug: "read-out-loud",
    published: true, // true = campaign is shown on the site. false = hidden everywhere.
    title: "Read Out Loud: a reader-generated series",
    cover: "Read\nOut Loud",
    brand: "Pageturn Books, a fictional brand",
    tag: "Community content",
    tile: "t2",
    summary:
      "A content system that turns customer book recommendations into short videos, quote cards and newsletter features.",
    goal: "Grow engagement and repeat visits",
    audience: "Readers aged 18 to 34 and gift buyers",
    scope: "Series format, templates, funny video ad, email copy",
    tools: "Canva, CapCut, AI video tools, Word",
    // image: "/assets/images/projects/read-out-loud-cover.jpg",
    brief:
      "Pageturn Books is a fictional independent bookshop. It wanted customers to talk about books, not only buy them. The brief was a repeatable series that lets readers become the content.",
    approach: [
      "Designed a weekly format: one reader, one book, one reason.",
      "Built Canva templates so each episode takes minutes to produce.",
      "Planned a newsletter feature to bring social viewers back to the shop.",
      "Wrote scripts, captions and an email to keep one voice across channels.",
    ],
    pillars: [
      { name: "Reader picks", text: "A real recommendation from a reader." },
      {
        name: "Quote cards",
        text: "One line that makes people want the book.",
      },
      {
        name: "Behind the shelf",
        text: "Show how the shop chooses and displays.",
      },
      { name: "Challenges", text: "Simple reading prompts to join in." },
    ],
    carousel: {
      title: "Three books friends keep lending",
      slides: [
        {
          label: "Slide 1",
          text: "Three books friends keep lending.",
          tile: "t2",
          image: "/assets/images/carousels/rol-1.png",
        },
        {
          label: "Slide 2",
          text: "The one you read in a night.",
          tile: "t5",
          image: "/assets/images/carousels/rol-2.png",
        },
        {
          label: "Slide 3",
          text: "The one that made you cry on a bus.",
          tile: "t2",
          image: "/assets/images/carousels/rol-3.png",
        },
        {
          label: "Slide 4",
          text: "The one you never gave back.",
          tile: "t5",
          image: "/assets/images/carousels/rol-4.png",
        },
        {
          label: "Slide 5",
          text: "Tell us yours.",
          tile: "t4",
          image: "/assets/images/carousels/rol-5.png",
        },
      ],
    },
    posts: [
      {
        label: "Quote card",
        text: "A good book is a conversation you can carry.",
        tile: "t2",
        image: "/assets/images/posts/rol-post1.png",
      },
      {
        label: "Shelf talk",
        text: "If you loved last month’s pick, start here.",
        tile: "t5",
        image: "/assets/images/posts/rol-post2.png",
      },
      {
        label: "Reader pick",
        text: "“I read it in one sitting.” Tell us yours.",
        tile: "t4",
        image: "/assets/images/posts/rol-post3.png",
      },
    ],
    stories: [
      {
        label: "Poll",
        text: "Fiction or non-fiction?",
        tile: "t2",
        image: "/assets/images/stories/rol-story1.png",
      },
      {
        label: "Question",
        text: "What are you reading now?",
        tile: "t5",
        image: "/assets/images/stories/rol-story2.png",
      },
      {
        label: "Countdown",
        text: "Episode four drops tonight.",
        tile: "t4",
        image: "/assets/images/stories/rol-story3.png",
      },
    ],
    ads: [
      {
        label: "Feed ad",
        text: "Say it out loud.",
        tile: "t2",
        cta: "Share your pick",
        image: "/assets/images/ads/rol-ad.png",
      },
    ],
    videos: [
      {
        title: "The book borrower",
        meta: "25 seconds. Funny concept ad, AI clips edited in CapCut.",
      },
    ],
    samples: [
      {
        type: "Email subject line",
        quote: "Your next favourite book is on someone else’s shelf.",
        note: "Preview line: Meet this week’s reader picks.",
      },
      {
        type: "Shelf card copy",
        quote: "Short, strange and impossible to put down. Ask us why.",
        note: "Written for a printed in-store card.",
      },
    ],
    kpis: [
      "Number of reader submissions each week",
      "Shares of the episode videos",
      "Newsletter sign-ups from social",
      "Return visits to the shop page",
    ],
  },
  {
    slug: "green-week",
    published: true, // true = campaign is shown on the site. false = hidden everywhere.
    title: "Green Week: a seven-day sustainability challenge",
    cover: "Green\nWeek",
    brand: "Leaf & Co, a fictional brand",
    tag: "Awareness campaign",
    tile: "t3",
    summary:
      "A daily-tip carousel series and short video prompts that invite followers to try one small habit each day.",
    goal: "Drive saves and shares",
    audience: "Students and young adults aged 18 to 30",
    scope: "Seven carousels, caption bank, hashtag plan",
    tools: "Canva, CapCut, AI video tools, Google Docs, Excel",
    // image: "/assets/images/projects/green-week-cover.jpg",
    brief:
      "Leaf & Co is a fictional reusable-goods brand. It wanted to start a conversation about sustainability without preaching. The brief was a short challenge that feels easy to join.",
    approach: [
      "Chose seven small habits that need no special budget or equipment.",
      "Turned each habit into one carousel with a single clear instruction.",
      "Wrote a caption bank and a hashtag set so posting stays consistent.",
      "Planned a closing day that asks people to share their own swap.",
    ],
    pillars: [
      { name: "Tip of the day", text: "One small habit with one clear step." },
      {
        name: "Swap spotlight",
        text: "A simple product swap people can copy.",
      },
      { name: "Community proof", text: "Reposts of people taking part." },
      { name: "Offer", text: "A gentle invite to try the reusable range." },
    ],
    carousel: {
      title: "Green Week: days one to five",
      slides: [
        {
          label: "Day 1",
          text: "Swap one plastic bottle.",
          tile: "t3",
          image: "/assets/images/carousels/gw-1.png",
        },
        {
          label: "Day 2",
          text: "Carry a tote, always.",
          tile: "t4",
          image: "/assets/images/carousels/gw-2.png",
        },
        {
          label: "Day 3",
          text: "Eat one meal meat-free.",
          tile: "t2",
          image: "/assets/images/carousels/gw-3.png",
        },
        {
          label: "Day 4",
          text: "Unplug what you’re not using.",
          tile: "t1",
          image: "/assets/images/carousels/gw-4.png",
        },
        {
          label: "Day 5",
          text: "Share your swap.",
          tile: "t5",
          image: "/assets/images/carousels/gw-5.png",
        },
      ],
    },
    posts: [
      {
        label: "Did you know",
        text: "One reusable bottle can replace hundreds of plastic ones.",
        tile: "t3",
      },
      {
        label: "Swap of the day",
        text: "Cloth over paper. Start with one.",
        tile: "t5",
      },
      {
        label: "Community post",
        text: "Show us your swap. Tag us.",
        tile: "t4",
      },
    ],
    stories: [
      { label: "Check-in poll", text: "Did you do today’s habit?", tile: "t3" },
      { label: "Quiz", text: "Which swap saves the most?", tile: "t5" },
      { label: "Join story", text: "Join Green Week.", tile: "t4" },
    ],
    ads: [
      {
        label: "Feed ad",
        text: "Seven days. One habit a day.",
        tile: "t3",
        cta: "Join Green Week",
      },
    ],
    videos: [
      {
        title: "Daily prompt",
        meta: "15 seconds. AI-generated clips, edited in CapCut.",
      },
    ],
    samples: [
      {
        type: "Short ad copy",
        quote:
          "Refill it. Reuse it. Repeat. Your small habit, one day at a time.",
        note: "Written for a 125-character ad limit.",
      },
      {
        type: "Instagram caption",
        quote: "One small swap today. Seven by Sunday.",
        note: "Opens the challenge on day one.",
      },
    ],
    kpis: [
      "Saves and shares per carousel",
      "Number of people posting their swap",
      "Growth in followers during the week",
      "Clicks to the reusable range",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ---------- Show / hide helpers (you do not need to edit these) ---------- */
export const liveProjects = projects.filter((p) => p.published);
const hasImg = (g: Graphic) => Boolean(g.image);
const allImg = (list: Graphic[]) =>
  list.length > 0 && list.every(hasImg) ? list : [];
export const readyCarousel = (p: Project) => allImg(p.carousel.slides);
export const readyStories = (p: Project) => allImg(p.stories);
export const readyPosts = (p: Project) => p.posts.filter(hasImg);
export const readyAds = (p: Project) => p.ads.filter(hasImg);
export const readyVideos = (p: Project) =>
  p.videos.filter((v) => Boolean(v.src));

export const showGraphics = liveProjects.some(
  (p) =>
    readyCarousel(p).length + readyPosts(p).length + readyAds(p).length > 0,
);
export const showVideo = liveProjects.some((p) => readyVideos(p).length > 0);

/** Menu links, hiding sections that have nothing to show yet */
export function getNav() {
  return nav.filter((n) => {
    if (n.href === "/#projects" || n.href === "/#writing")
      return liveProjects.length > 0;
    if (n.href === "/#graphics") return showGraphics;
    if (n.href === "/#video") return showVideo;
    return true;
  });
}

// A sample content-pillar plan shown in the Strategy section on the home page
export const pillars = [
  {
    name: "Ritual",
    purpose: "Show the product inside daily life",
    formats: "Reels, stories",
    measure: "Views, completion rate",
  },
  {
    name: "Craft",
    purpose: "Build trust through origin and process",
    formats: "Carousels, short explainers",
    measure: "Saves, shares",
  },
  {
    name: "Community",
    purpose: "Invite participation",
    formats: "Polls, reposted customer content",
    measure: "Comments, replies",
  },
  {
    name: "Offer",
    purpose: "Turn interest into action",
    formats: "Ads, email",
    measure: "Click-through rate",
  },
];

export const steps = [
  { title: "Research", text: "Audience, competitors and platform trends." },
  { title: "Strategy", text: "Goals, pillars, tone and a content plan." },
  { title: "Create", text: "Write, design in Canva, shoot and edit." },
  { title: "Refine", text: "Proofread, fact-check and review AI drafts." },
  {
    title: "Deliver",
    text: "Organised files, captions and a posting schedule.",
  },
];
