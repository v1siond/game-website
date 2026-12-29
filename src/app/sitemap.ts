import type { MetadataRoute } from 'next'
import { contentLastModified } from '@/lib/cv-data'
import { blogOptions, listPosts } from '@/lib/blog/posts'
import { sitemapEntries } from '@/lib/sitemapEntries'

// Every page crawlers are pointed at, dated (src/lib/sitemapEntries.ts); drafts never reach a production build's
// list.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [lastModified, posts] = await Promise.all([contentLastModified(), listPosts(blogOptions())])
  return sitemapEntries({ lastModified, posts })
}
