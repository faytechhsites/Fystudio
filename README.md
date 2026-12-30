# Akpan, Favour Aniefiok: Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Change the colours (one file)
Open `src/app/globals.css`. The block at the top holds every colour:
`:root` is light mode, `.dark` is dark mode. Nothing else needs touching.

## Change the content (one file)
`src/data/content.ts` holds all text, links, projects, videos and file paths.

## How the pages work
The home page shows an overview. Each campaign in `content.ts` automatically gets its own page at
`/projects/<slug>` (for example `/projects/slow-mornings`) with its brief, pillars, carousel, posts,
stories, ads, videos, copy and measurement plan.

## Hiding unfinished parts
The site hides anything without a real file and shows it again when you add one.
- A campaign shows only if `published: true` in `content.ts` (set `false` to hide it everywhere).
- A post, ad or video shows only when it has an `image:` or `src:` line.
- A carousel or story set shows only when every slide or frame has an image.
- The Graphics and Video sections and their menu links disappear when nothing in them is ready.

## Add your files
Everything in `public/` is served from the site root, so
`public/assets/cv/Favour-Akpan-CV.pdf` is available at `/assets/cv/Favour-Akpan-CV.pdf`.

- CV: `public/assets/cv/Favour-Akpan-CV.pdf` (already linked)
- Covers: `public/assets/images/projects/`, then uncomment `image:` on the project
- Carousel slides, posts, stories, ads: `public/assets/images/{carousels,posts,stories,ads}/`, then add `image:` to each item inside its project
- Videos: `public/assets/video/` and posters in `public/assets/video/posters/`, then add `src:` and `poster:`
- Naming pattern: `campaign-slug-type-01.jpg` (e.g. `green-week-post-02.jpg`)
- See `portfolio-workflow-guide.docx` for sizes and the full workflow.

## Theme toggle
`src/components/ThemeToggle.tsx`. It follows the visitor's system theme on first visit and remembers their choice afterwards.
