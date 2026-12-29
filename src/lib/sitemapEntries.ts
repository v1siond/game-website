import { BLOG_PATH, postPath } from '@/lib/blog/links'
import { postDay, type PostSummary } from '@/lib/blog/post'
import { lessonPath, lessons } from '@/lib/plain/lessons'
import { INDEXED_PATHS, absoluteUrl } from '@/lib/seo'

type Entry = { url: string; lastModified: Date }

type SitemapFacts = {
  /** When the content files last changed: every page built from them changed then. */
  lastModified: Date
  /** The posts the build lists, newest first; drafts never reach a production build's list. */
  posts: readonly PostSummary[]
}

/** Every page crawlers are pointed at, once each: the home page, the worlds and the CV in every language (built
 *  from the content, so dated by it), the blog (dated by its newest post), each post, and each lesson (dated by
 *  when it was first posted). */
export function sitemapEntries({ lastModified, posts }: SitemapFacts): Entry[] {
  return [
    ...INDEXED_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified })),
    { url: absoluteUrl(BLOG_PATH), lastModified: posts.length > 0 ? postDay(posts[0].date) : lastModified },
    ...posts.map((post) => ({ url: absoluteUrl(postPath(post.slug)), lastModified: postDay(post.date) })),
    ...lessons().map((lesson) => ({ url: absoluteUrl(lessonPath(lesson.slug)), lastModified: postDay(lesson.originalDate) })),
  ]
}
