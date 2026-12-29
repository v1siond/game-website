import { BLOG_PATH } from '@/lib/blog/links'
import { PREVIEW_IMAGE } from '@/lib/seo'
import { blogIndex } from './content'
import { BLOG_MARKDOWN_PATH, lessonMarkdownPath, lessonPath, lessons } from './lessons'

export type Page = { path: string; markdownPath: string; title: string; description: string; kind: 'page' | 'lesson' }

// The blog and every lesson, each with its markdown copy and its title ("<title> | <his name>"). The sitemap,
// llms.txt and each page's head are built from this list; the home page's head comes from the CV (src/lib/seo.ts).
export const pages = (fullName: string): Page[] => {
  const all = lessons()
  const titled = (title: string) => `${title} | ${fullName}`
  return [
    { path: BLOG_PATH, markdownPath: BLOG_MARKDOWN_PATH, title: titled(blogIndex.title), description: blogIndex.description(all.length), kind: 'page' },
    ...all.map((lesson): Page => ({ path: lessonPath(lesson.slug), markdownPath: lessonMarkdownPath(lesson.slug), title: titled(lesson.title), description: lesson.teaser, kind: 'lesson' })),
  ]
}

/** The page at a path of the list; a path the list doesn't hold is a bug in the caller, so it throws. */
export const pageAt = (path: string, fullName: string): Page => {
  const page = pages(fullName).find((entry) => entry.path === path)
  if (!page) throw new Error(`no plain page at ${path}`)
  return page
}

// The site's share card (src/app/opengraph-image.tsx); a page that sets its own Open Graph tags names it again.
export const shareImage = (alt: string) => ({ ...PREVIEW_IMAGE, alt })
