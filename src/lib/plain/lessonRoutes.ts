import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { BLOG_PATH } from '../blog/links'

// The lessons share /blog/<slug> with the posts, but render in the plain site's own layout, so each is built at
// /lesson/<slug> and served at its /blog address by a rewrite. next.config.ts reads this module by relative path,
// so it imports nothing through the @ alias.

type Rewrite = { source: string; destination: string }
type Redirect = Rewrite & { permanent: boolean }
export type LessonRoutes = { rewrites: Rewrite[]; redirects: Redirect[] }

/** The route the lesson pages are built at, never linked. */
export const LESSON_ROUTE = '/lesson'

const clashOf = (lessonSlugs: string[], postSlugs: string[]): string[] => lessonSlugs.filter((slug) => postSlugs.includes(slug))

/** The rewrites that serve each lesson and its markdown copy under /blog, and the redirect that sends the build
 *  route back there. Throws when a lesson slug is also a post slug, since one address would hide the other. */
export function lessonRoutes(lessonSlugs: string[], postSlugs: string[]): LessonRoutes {
  const clash = clashOf(lessonSlugs, postSlugs)
  if (clash.length > 0) throw new Error(`a lesson and a post share the address ${BLOG_PATH}/<slug>: ${clash.join(', ')}`)
  const slugs = `:slug(${lessonSlugs.join('|')})`
  return {
    rewrites: [
      { source: `${BLOG_PATH}/${slugs}`, destination: `${LESSON_ROUTE}/:slug` },
      { source: `${BLOG_PATH}/${slugs}/index.md`, destination: `${LESSON_ROUTE}/:slug/index.md` },
    ],
    redirects: [{ source: `${LESSON_ROUTE}/:slug*`, destination: `${BLOG_PATH}/:slug*`, permanent: true }],
  }
}

// A post's slug is its file name (src/lib/blog/posts.ts reads only <slug>.md), drafts included, so a draft can't
// take a lesson's address either.
const postSlugsIn = (root: string): string[] =>
  readdirSync(join(root, 'content', 'blog'))
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -'.md'.length))

const lessonSlugsIn = (root: string): string[] =>
  (JSON.parse(readFileSync(join(root, 'content', 'lessons', 'posts.json'), 'utf8')) as { slug: string }[]).map((lesson) => lesson.slug)

/** lessonRoutes for the lessons and posts in the site's content folder. */
export const lessonRoutesOnDisk = (root: string): LessonRoutes => lessonRoutes(lessonSlugsIn(root), postSlugsIn(root))
