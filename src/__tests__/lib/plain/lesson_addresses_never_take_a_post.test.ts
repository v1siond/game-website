import { join } from 'node:path'
import { lessonRoutes, lessonRoutesOnDisk } from '@/lib/plain/lessonRoutes'

// A lesson is served at /blog/<slug>, the address space the posts already use, from its own route (/lesson/<slug>),
// so the lesson keeps the plain site's page while the posts keep theirs.
describe('lessonRoutes', () => {
  const routes = lessonRoutes(['css-one', 'sass-two'], ['a-post'])

  it('serves each lesson and its markdown copy under /blog from the lesson route', () => {
    expect(routes.rewrites).toEqual([
      { source: '/blog/:slug(css-one|sass-two)', destination: '/lesson/:slug' },
      { source: '/blog/:slug(css-one|sass-two)/index.md', destination: '/lesson/:slug/index.md' },
    ])
  })

  it('sends the lesson route itself back to the /blog address, so a lesson has one address', () => {
    expect(routes.redirects).toEqual([{ source: '/lesson/:slug*', destination: '/blog/:slug*', permanent: true }])
  })

  it('refuses a lesson whose slug is a post slug, naming it', () => {
    expect(() => lessonRoutes(['css-one', 'a-post'], ['a-post'])).toThrow('a-post')
  })

  it('finds no clash between the lessons and the posts on disk', () => {
    const fromDisk = lessonRoutesOnDisk(join(process.cwd()))
    expect(fromDisk.rewrites[0].source).toContain('build-a-2d-animation-using-only-css')
    expect(fromDisk.rewrites[0].source).not.toContain('css-page-transition-portals')
  })
})
