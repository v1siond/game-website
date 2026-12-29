import { BLOG_PATH } from '@/lib/blog/links'
import { PREVIEW_IMAGE } from '@/lib/seo'
import { blogIndex, homeMeta, person } from './content'
import { BLOG_MARKDOWN_PATH, lessonMarkdownPath, lessonPath, lessons } from './lessons'

export type Page = { path: string; markdownPath: string; title: string; description: string; kind: 'page' | 'lesson' }

export const pageTitle = (title: string) => `${title} | ${person.name}`

// Every page of the plain site, each with its markdown copy. The sitemap, llms.txt and each page's markdown
// alternate are built from this list.
export const pages = (): Page[] => {
  const all = lessons()
  return [
    { path: '/', markdownPath: '/index.md', title: homeMeta.title, description: homeMeta.description, kind: 'page' },
    { path: BLOG_PATH, markdownPath: BLOG_MARKDOWN_PATH, title: pageTitle(blogIndex.title), description: blogIndex.description(all.length), kind: 'page' },
    ...all.map((lesson): Page => ({ path: lessonPath(lesson.slug), markdownPath: lessonMarkdownPath(lesson.slug), title: pageTitle(lesson.title), description: lesson.teaser, kind: 'lesson' })),
  ]
}

/** The page at a path of the list; a path the list doesn't hold is a bug in the caller, so it throws. */
export const pageAt = (path: string): Page => {
  const page = pages().find((entry) => entry.path === path)
  if (!page) throw new Error(`no plain page at ${path}`)
  return page
}

// The site's share card (src/app/opengraph-image.tsx); a page that sets its own Open Graph tags names it again.
export const shareImage = (alt: string) => ({ ...PREVIEW_IMAGE, alt })
