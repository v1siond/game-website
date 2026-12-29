import type { Metadata } from 'next'
import type { CVData } from './cv/content'
import { CV_PATHS, locales, type CVPath } from '@/i18n/config'
import type { PostMeta } from './blog/post'
import { postPath } from './blog/links'
import { INTERACTIVE_PATH } from './worlds/worldLinks'
import { headings } from './plain/content'

// What search engines, link previews and the web manifest say about the site, built from the Decap
// content so a CV edit changes them too. Plain functions of the CV, no Next runtime.

/** The one address the site is served on; canonicals, the sitemap and the JSON-LD are built from it. */
export const SITE_URL = 'https://alexanderpulido.dev'

/** SITE_URL parsed once: the metadataBase every page's relative metadata URLs resolve against. */
export const SITE_ORIGIN = new URL(SITE_URL)

// Every page the site serves is open to crawlers, with large image previews.
const INDEXED_ROBOTS: Metadata['robots'] = { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }

/** The pages built from the CV that crawlers are pointed at, by path: the home page, the worlds and the CV in every
 *  language. The blog and the lessons list their own (src/lib/plain/pages.ts). */
export type IndexedPath = '/' | typeof INTERACTIVE_PATH | CVPath
export const INDEXED_PATHS: readonly IndexedPath[] = ['/', INTERACTIVE_PATH, ...locales.map((locale) => CV_PATHS[locale])]

// The CV's language versions, named on each of them so search engines show the visitor's own; a
// visitor whose language is none of them gets the English one.
const CV_LANGUAGES = { ...CV_PATHS, 'x-default': CV_PATHS.en }

const DESCRIPTION_LIMIT = 160

/** The link preview card, rendered by src/app/opengraph-image.tsx at this path and size. */
export const PREVIEW_IMAGE = { url: '/opengraph-image', width: 1200, height: 630 } as const

type SeoFacts = Pick<CVData, 'fullName' | 'professionalSummary' | 'contact' | 'techStack' | 'labels'>

/** The role part of the headline: "Senior Staff Full-Stack & AI Systems Engineer with 10+ years of proven success" gives "Senior Staff Full-Stack & AI Systems Engineer". */
export function shortRole(headline: string): string {
  return headline.split(/\s+with\s+/i)[0].trim()
}

const sentence = (text: string): string => (/[.!?]$/.test(text) ? text : `${text}.`)

// Cut at the last whole word that fits, so a long headline never ends mid word.
const clip = (text: string, limit: number): string => {
  if (text.length <= limit) return text
  const cut = text.slice(0, limit - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

const sentencesOf = (text: string): string[] => text.split(/(?<=[.!?])\s+/).filter(Boolean).map(sentence)

// Add the next sentence while it fits and stop at the first that does not, so the snippet never ends mid
// sentence and never skips one.
const fitSentences = (lead: string, [next, ...rest]: string[], limit: number): string => {
  if (next === undefined) return lead
  const longer = `${lead} ${next}`
  if (longer.length > limit) return lead
  return fitSentences(longer, rest, limit)
}

/** The headline and the tagline's whole sentences that fit, about one search result snippet long. */
export function siteDescription({ professionalSummary }: SeoFacts): string {
  const { headline, tagline } = professionalSummary
  const lead = sentence(headline)
  if (lead.length > DESCRIPTION_LIMIT) return clip(lead, DESCRIPTION_LIMIT)
  return fitSentences(lead, sentencesOf(tagline), DESCRIPTION_LIMIT)
}

/** Every tool of the tech stack once, in the order the CV lists them. */
export function techKeywords({ techStack }: Pick<CVData, 'techStack'>): string[] {
  return [...new Set(techStack.flatMap((category) => category.items))]
}

export const absoluteUrl = (path: string): string => new URL(path, SITE_URL).toString()

/** "<his full name> | <role>", the title of the home page and of the site as a whole. */
export function siteTitle(cv: SeoFacts): string {
  return `${cv.fullName} | ${shortRole(cv.professionalSummary.headline)}`
}

// Each indexed page's own title and alternates: the home page carries the site title and names its markdown copy,
// the worlds the plain page's name for them, every CV page the CV's title and its other languages.
const HEAD_FOR: Record<'/' | typeof INTERACTIVE_PATH | 'cv', (cv: SeoFacts, path: IndexedPath) => { title: string; alternates: Metadata['alternates'] }> = {
  '/': (cv) => ({ title: siteTitle(cv), alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } } }),
  [INTERACTIVE_PATH]: (cv) => ({ title: `${headings.interactive} | ${cv.fullName}`, alternates: { canonical: INTERACTIVE_PATH } }),
  cv: (cv, path) => ({ title: `${cv.labels.actions.cv} | ${cv.fullName}`, alternates: { canonical: path, languages: CV_LANGUAGES } }),
}

const headOf = (cv: SeoFacts, path: IndexedPath) => (HEAD_FOR[path as '/'] ?? HEAD_FOR.cv)(cv, path)

/** The head of one indexed page: title, description, canonical, Open Graph, Twitter and keywords. */
export function pageMetadata(cv: SeoFacts, path: IndexedPath): Metadata {
  const { title, alternates } = headOf(cv, path)
  const description = siteDescription(cv)
  // A page's openGraph replaces the parent's whole, so the card the root image file provides is named here.
  const images = [{ ...PREVIEW_IMAGE, alt: siteTitle(cv) }]

  return {
    metadataBase: SITE_ORIGIN,
    title,
    description,
    applicationName: cv.fullName,
    keywords: [cv.fullName, ...techKeywords(cv)],
    authors: [{ name: cv.fullName, url: SITE_URL }],
    creator: cv.fullName,
    publisher: cv.fullName,
    alternates,
    robots: INDEXED_ROBOTS,
    openGraph: {
      type: 'profile',
      url: path,
      siteName: cv.fullName,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

/** The schema.org ProfilePage of one indexed page: its address, when its content last changed, and him
 *  as its main entity, for the application/ld+json script. */
export function profilePageJsonLd(cv: SeoFacts, path: IndexedPath, dateModified: Date) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(path),
    dateModified: dateModified.toISOString(),
    mainEntity: {
      '@type': 'Person',
      name: cv.fullName,
      jobTitle: shortRole(cv.professionalSummary.headline),
      description: siteDescription(cv),
      url: SITE_URL,
      image: absoluteUrl(PREVIEW_IMAGE.url),
      email: `mailto:${cv.contact.email}`,
      sameAs: [cv.contact.linkedin],
      knowsAbout: techKeywords(cv),
    },
  }
}

// "<" is escaped so no content string can close the script tag early.
/** A JSON-LD object as the text of its application/ld+json script. */
export const jsonLdHtml = (value: unknown): string => JSON.stringify(value).replace(/</g, '\\u003c')

type PreviewImage = { url: string; alt: string; width?: number; height?: number }

// A post's cover is its link preview; a post without one shows the site's card.
const previewImageOf = (cv: SeoFacts, post: PostMeta): PreviewImage => {
  if (!post.cover) return { ...PREVIEW_IMAGE, alt: siteTitle(cv) }
  return { url: post.cover, alt: post.coverAlt ?? post.title }
}

type BlogHead = {
  path: string
  title: string
  description: string
  image: PreviewImage
  openGraph: Record<string, unknown>
  keywords?: string[]
}

const blogHead = (cv: SeoFacts, { path, title, description, image, openGraph, keywords }: BlogHead): Metadata => ({
  metadataBase: SITE_ORIGIN,
  title,
  description,
  keywords,
  authors: [{ name: cv.fullName, url: SITE_URL }],
  creator: cv.fullName,
  alternates: { canonical: path },
  robots: INDEXED_ROBOTS,
  openGraph: { url: path, siteName: cv.fullName, title, description, images: [image], ...openGraph },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
})

const postKeywords = ({ keyword, tags }: PostMeta): string[] => [...new Set([keyword, ...tags])]

/** The head of one post: title, description, canonical, Open Graph with the post's cover, Twitter and keywords.
 *  /blog itself is a plain page with its own head (src/app/(plain)/blog/page.tsx). */
export function blogMetadata(cv: SeoFacts, post: PostMeta): Metadata {
  return blogHead(cv, {
    path: postPath(post.slug),
    title: `${post.title} | ${cv.fullName}`,
    description: post.description,
    image: previewImageOf(cv, post),
    keywords: postKeywords(post),
    openGraph: { type: 'article', publishedTime: post.date, authors: [cv.fullName], tags: post.tags },
  })
}

/** The schema.org BlogPosting of one post: what it is, when he published it, its cover and him as its
 *  author, for the application/ld+json script of the post page. */
export function blogPostingJsonLd(cv: SeoFacts, post: PostMeta) {
  const url = absoluteUrl(postPath(post.slug))
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(previewImageOf(cv, post).url),
    keywords: postKeywords(post),
    inLanguage: 'en',
    author: { '@type': 'Person', name: cv.fullName, url: SITE_URL },
  }
}
