import { BLOG_PATH, postPath } from '@/lib/blog/links'
import { postDay, type PostSummary } from '@/lib/blog/post'
import { lessonPath, lessons } from '@/lib/plain/lessons'
import { pages } from '@/lib/plain/pages'
import { INDEXED_PATHS, absoluteUrl } from '@/lib/seo'

type Entry = { url: string; lastModified: Date }

type SitemapFacts = {
  /** When the content files last changed: every page built from them changed then. */
  lastModified: Date
  /** The posts the build lists, newest first; drafts never reach a production build's list. */
  posts: readonly PostSummary[]
}

// The date of each plain page: a lesson keeps the day it was first posted, the blog changed with its newest post,
// and the home page with the content.
const plainDates = ({ lastModified, posts }: SitemapFacts): Map<string, Date> =>
  new Map([
    ['/', lastModified],
    [BLOG_PATH, posts.length > 0 ? postDay(posts[0].date) : lastModified],
    ...lessons().map((lesson): [string, Date] => [lessonPath(lesson.slug), postDay(lesson.originalDate)]),
  ])

/** Every page crawlers are pointed at: the plain pages and the lessons, the worlds and the CV in every language,
 *  and each post, once each. */
export function sitemapEntries(facts: SitemapFacts): Entry[] {
  const dates = plainDates(facts)
  return [
    ...pages().map((page) => ({ url: absoluteUrl(page.path), lastModified: dates.get(page.path) ?? facts.lastModified })),
    ...INDEXED_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified: facts.lastModified })),
    ...facts.posts.map((post) => ({ url: absoluteUrl(postPath(post.slug)), lastModified: postDay(post.date) })),
  ]
}
