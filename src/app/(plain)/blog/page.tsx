import type { Metadata } from 'next'
import { BlogIndexView } from '@/components/plain/BlogIndexView'
import { BLOG_PATH } from '@/lib/blog/links'
import { blogOptions, listPosts } from '@/lib/blog/posts'
import { getAllCVData } from '@/lib/cv-data'
import { blogJsonLd } from '@/lib/plain/jsonLd'
import { pageAt, shareImage } from '@/lib/plain/pages'
import { jsonLdHtml } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const { fullName } = await getAllCVData('en')
  const page = pageAt(BLOG_PATH, fullName)
  const images = [shareImage(page.title)]
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path, types: { 'text/markdown': page.markdownPath } },
    openGraph: { type: 'website', url: page.path, siteName: fullName, title: page.title, description: page.description, locale: 'en_US', images },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images },
  }
}

// The posts the build shows (drafts only on the dev server), from content/blog, then the lessons.
export default async function BlogIndex() {
  const [cv, posts] = await Promise.all([getAllCVData('en'), listPosts(blogOptions())])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(blogJsonLd(cv.fullName)) }} />
      <BlogIndexView posts={posts} postsHeading={cv.labels.sections.posts} />
    </>
  )
}
