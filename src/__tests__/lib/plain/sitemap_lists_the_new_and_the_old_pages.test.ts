import { sitemapEntries } from '@/lib/sitemapEntries'

const lastModified = new Date('2026-12-20T00:00:00Z')
const post = { slug: 'a-post', title: 'A post', date: '2026-10-26', description: 'About a post.', draft: false }

describe('sitemapEntries', () => {
  const urls = sitemapEntries({ lastModified, posts: [post] }).map((entry) => entry.url)

  it('lists the home page, the worlds, the blog and every CV', () => {
    for (const path of ['/', '/interactive', '/blog', '/cv', '/es/cv', '/it/cv']) {
      expect(urls).toContain(`https://alexanderpulido.dev${path}`)
    }
  })

  it('lists every post and every lesson under /blog', () => {
    expect(urls).toContain('https://alexanderpulido.dev/blog/a-post')
    expect(urls).toContain('https://alexanderpulido.dev/blog/build-a-2d-animation-using-only-css')
    expect(urls.filter((url) => url.startsWith('https://alexanderpulido.dev/blog/'))).toHaveLength(19)
  })

  it('names each address once', () => {
    expect(new Set(urls).size).toBe(urls.length)
  })

  it('dates a lesson by when it was first posted', () => {
    const lesson = sitemapEntries({ lastModified, posts: [] }).find((entry) => entry.url.endsWith('/blog/build-a-2d-animation-using-only-css'))
    expect(lesson?.lastModified).toEqual(new Date('2017-11-27T00:00:00Z'))
  })
})
