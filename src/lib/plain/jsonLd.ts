import { BLOG_PATH } from '@/lib/blog/links'
import { SITE_URL, absoluteUrl } from '@/lib/seo'
import { blogIndex } from './content'
import { lessonPath, lessons, type Lesson } from './lessons'

// The blog's and the lessons' structured data, written into their script tags with jsonLdHtml (src/lib/seo.ts).
// The home page carries the CV's ProfilePage (profilePageJsonLd).

const author = (fullName: string) => ({ '@type': 'Person', name: fullName, url: SITE_URL })

const postingOf = (lesson: Lesson, fullName: string) => ({
  '@type': 'BlogPosting',
  '@id': `${absoluteUrl(lessonPath(lesson.slug))}#lesson`,
  headline: lesson.title,
  description: lesson.teaser,
  url: absoluteUrl(lessonPath(lesson.slug)),
  datePublished: lesson.originalDate,
  inLanguage: 'en',
  author: author(fullName),
  ...(lesson.cover ? { image: absoluteUrl(lesson.cover) } : {}),
  ...(lesson.video ? { video: { '@type': 'VideoObject', name: lesson.title, description: lesson.teaser, contentUrl: absoluteUrl(lesson.video), uploadDate: lesson.originalDate } } : {}),
})

/** The /blog index: a Blog with every lesson as a BlogPosting, in publishing order. The posts carry their own
 *  BlogPosting on their pages. */
export const blogJsonLd = (fullName: string) => {
  const all = lessons()
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${absoluteUrl(BLOG_PATH)}#blog`,
    name: blogIndex.title,
    description: blogIndex.description(all.length),
    url: absoluteUrl(BLOG_PATH),
    author: author(fullName),
    blogPost: all.map((lesson) => postingOf(lesson, fullName)),
  }
}

/** One lesson: a BlogPosting that is part of the /blog Blog. */
export const lessonJsonLd = (lesson: Lesson, fullName: string) => ({
  '@context': 'https://schema.org',
  ...postingOf(lesson, fullName),
  isPartOf: { '@id': `${absoluteUrl(BLOG_PATH)}#blog` },
})
