import type { Metadata } from 'next'
import { BlogIndexView } from '@/components/plain/BlogIndexView'
import { BLOG_PATH } from '@/lib/blog/links'
import { blogOptions, listPosts } from '@/lib/blog/posts'
import { getAllCVData } from '@/lib/cv-data'
import { person } from '@/lib/plain/content'
import { blogJsonLd } from '@/lib/plain/jsonLd'
import { pageAt, shareImage } from '@/lib/plain/pages'
import { jsonLdHtml } from '@/lib/seo'

const page = pageAt(BLOG_PATH)
const images = [shareImage(page.title)]

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: page.path, types: { 'text/markdown': page.markdownPath } },
  openGraph: { type: 'website', url: page.path, siteName: person.name, title: page.title, description: page.description, locale: 'en_US', images },
  twitter: { card: 'summary_large_image', title: page.title, description: page.description, images },
}

// The posts the build shows (drafts only on the dev server), from content/blog, then the lessons.
export default async function BlogIndex() {
  const [cv, posts] = await Promise.all([getAllCVData('en'), listPosts(blogOptions())])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(blogJsonLd()) }} />
      <BlogIndexView posts={posts} postsHeading={cv.labels.sections.posts} />
    </>
  )
}
