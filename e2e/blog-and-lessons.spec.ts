import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test, expect } from '@playwright/test'
import { markdownLinks, readMain, squash } from './support/pageText'

// /blog lists the posts the build shows (drafts too on this dev server) and the 18 lessons; each lesson opens at
// /blog/<slug> in the plain site's page, with its markdown copy at /blog/<slug>/index.md.

const lessons: { slug: string; title: string; video: string | null }[] = JSON.parse(readFileSync(join(process.cwd(), 'content', 'lessons', 'posts.json'), 'utf8'))
const postSlugs = readdirSync(join(process.cwd(), 'content', 'blog')).filter((name) => name.endsWith('.md')).map((name) => name.slice(0, -3))

test('/blog lists every post and the 18 lessons, each at its /blog address', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog')
  const posts = page.getByRole('region', { name: 'Posts' })
  for (const slug of postSlugs) await expect(posts.locator(`a[href="/blog/${slug}"]`)).toHaveCount(1)
  const lessonList = page.getByRole('region', { name: 'Lessons' }).getByRole('listitem')
  await expect(lessonList).toHaveCount(18)
  for (const lesson of lessons) await expect(page.locator(`a[href="/blog/${lesson.slug}"]`)).toHaveText(lesson.title)
})

test('a post still opens in its own page', async ({ page }) => {
  await page.goto(`/blog/${postSlugs[0]}`)
  await expect(page.getByRole('navigation', { name: 'Sections' })).toHaveCount(0)
  await expect(page.locator('.post-body')).toBeVisible()
})

test('a lesson opens at its /blog address with the plain header, its video and a live result that loads', async ({ page }) => {
  const lesson = lessons[0]
  await page.goto(`/blog/${lesson.slug}`)
  await expect(page).toHaveURL(new RegExp(`/blog/${lesson.slug}$`))
  await expect(page.getByRole('navigation', { name: 'Sections' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title)
  await expect(page.locator(`video source[src="${lesson.video}"]`)).toBeAttached()
  const videoStatus = await page.evaluate(async (src) => (await fetch(src, { method: 'HEAD' })).status, lesson.video!)
  expect(videoStatus).toBe(200)

  const frame = page.locator('.live-result iframe').first()
  await frame.scrollIntoViewIfNeeded()
  await expect(page.frameLocator('.live-result iframe').first().locator('body *').first()).toBeAttached()
})

test('the lesson route itself sends the visitor to the lesson at /blog', async ({ request }) => {
  const response = await request.get(`/lesson/${lessons[0].slug}`, { maxRedirects: 0 })
  expect(response.status()).toBe(308)
  expect(response.headers().location).toBe(`/blog/${lessons[0].slug}`)
})

test('/blog/index.md holds every piece of the blog page text and every one of its links', async ({ request }) => {
  const page = readMain(await (await request.get('/blog')).text())
  const markdown = await (await request.get('/blog/index.md')).text()
  const flat = squash(markdown)
  expect(page.nodes.filter((text) => !flat.includes(text))).toEqual([])
  const links = new Set(markdownLinks(markdown))
  expect(page.hrefs.filter((href) => !links.has(href))).toEqual([])
})

for (const lesson of lessons) {
  test(`the markdown copy of "${lesson.title}" holds every piece of text and every link of its page`, async ({ request }) => {
    const page = readMain(await (await request.get(`/blog/${lesson.slug}`)).text())
    const response = await request.get(`/blog/${lesson.slug}/index.md`)
    expect(response.headers()['content-type']).toContain('text/markdown')
    const copy = await response.text()
    const flat = squash(copy)
    expect(page.nodes.filter((text) => !flat.includes(text))).toEqual([])
    // a lesson links some addresses bare or inside its own HTML, so an address counts wherever the copy has it
    expect(page.hrefs.filter((href) => !copy.includes(href))).toEqual([])
    expect(page.nodes.length).toBeGreaterThan(20)
  })
}
