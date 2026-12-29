# The plain site

The home page at `/` is a plain page about Alexander: who he is, the projects, the experience, open source, the
lessons, contact, and a last section that links the 17 worlds at `/interactive`. It has its own layout, with a
header and a dark mode switch, and none of the worlds' code or styles.

## Where things are

| What | Where |
|------|-------|
| Every sentence of the home page, the lesson chrome and the blog index title | `src/lib/plain/content.ts` |
| The layout, the home page, `/blog` and the lesson pages | `src/app/(plain)/` |
| The header, the dark mode switch, the blog index and a lesson's page | `src/components/plain/` |
| The styles, the light and dark colours | `src/styles/plain.css`, the colour names in `tailwind.config.ts` |
| The 18 lessons: `posts.json`, each lesson's markdown and its live results | `content/lessons/` |
| The lessons' videos and the files of each step's live result | `public/blog/<slug>/` |

The page and its markdown copy read the same content file, so they can't say different things. A change of
wording goes into `content.ts` and nowhere else.

## Addresses

- `/` the home page, `/index.md` its markdown copy.
- `/blog` the posts the build lists, then the lessons; `/blog/index.md` its copy. A build where every post is a
  draft shows no posts part, only the lessons.
- `/blog/<slug>` a post (`src/app/(blog)/`, unchanged) or a lesson. A lesson is built at `/lesson/<slug>` and
  served at `/blog/<slug>` by a rewrite, its copy at `/blog/<slug>/index.md`; `/lesson/<slug>` itself redirects
  to `/blog/<slug>`. The rewrites come from `src/lib/plain/lessonRoutes.ts`, and the build stops when a lesson
  and a post share a slug.
- `/interactive` the worlds, as `/` used to show them.
- `/llms.txt` one file for the whole site: the home page, the blog, every lesson with its copy, the
  interactive version, the CV in every language, the services, the posts, the profiles and open source.
- `/sitemap.xml` every page above, the CV in every language and each post (`src/lib/sitemapEntries.ts`).

## Old links to the worlds

Before, a link to `/` named a world with `?capture=<id>` and a profession with `?profession=<id>`. The home page
hands both on to `/interactive` with their query and hash, with an inline script that runs before the rest of the
page is parsed (`WORLD_LINK_SCRIPT` in `src/lib/worlds/worldLinks.ts`). A redirect rule in `next.config.ts` can't do
it: Netlify answers `/` from its cache whatever the query is, so the rule never sees these links. A world picked
in the menu lives in localStorage and opens again at `/interactive`, while `/` stays the plain page. A section
link such as `/#about` names a section of a world page and lands on the plain page.

The CV's "Back to the site" returns to the page the visit came from: `/interactive` when the visitor opened the
CV from a world, `/` otherwise (`src/lib/siteReturn.ts`, `RememberReturn` on both pages).

## Dark mode

Each colour is written once with `light-dark()` in `plain.css`, so the system setting decides on a first visit.
A small script, the body's first child, sets `data-theme` on `<html>` from the saved choice or the system
setting before anything paints, and the switch saves the choice in localStorage under `theme`.

## Lesson frames

A lesson runs each step's result in a sandboxed frame of `public/blog/<slug>/live/<step>/`. Every other page
of the site refuses to be framed; these files allow framing by the site itself and nothing else
(`lessonFrameCsp` in `src/lib/securityHeaders.ts`).

## Tests

- Jest, `src/__tests__/lib/plain/`: the old world link script, the lesson routes and the slug clash, the home page's
  markdown sections, each lesson's copy against its source, the sitemap and the CV's way back. `llmsText.test.ts`
  and `securityHeaders.test.ts` cover llms.txt and the frame headers.
- Playwright, `e2e/plain-home.spec.ts`, `e2e/interactive.spec.ts`, `e2e/blog-and-lessons.spec.ts`,
  `e2e/search-files.spec.ts`: the pages in a browser, and each markdown copy against its page's text and links.
