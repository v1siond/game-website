import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test, expect } from '@playwright/test'
import { markdownLinks, markdownPieces, readMain, squash } from './support/pageText'

// The home page shows what the worlds show, from content/cv and in their order, in a plain look; the worlds moved
// to /interactive and the last section links them.

const { labels } = JSON.parse(readFileSync(join(process.cwd(), 'content', 'cv', 'labels.json'), 'utf8')).en
const { fullName } = JSON.parse(readFileSync(join(process.cwd(), 'content', 'cv', 'summary.json'), 'utf8')).en
const s = labels.sections
const SECTIONS = [s.about, s.workExperience, s.techStack, s.services, s.projects, s.ventures, s.bands, s.muayThai, 'Lessons', s.contact, 'Interactive version']

test("the home page opens with his name and shows the worlds' sections in their order, with no world", async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(fullName)
  await expect(page.locator('main h2')).toHaveText(SECTIONS)
  await expect(page.locator('[data-world-root]')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: labels.hud.sectionTabs })).toBeVisible()
})

test('an old link to a section of the worlds, such as /#about, lands on that section', async ({ page }) => {
  await page.goto('/#about')
  await expect(page.getByRole('heading', { level: 2, name: s.about })).toBeInViewport()
  await expect(page.locator('#about')).toBeAttached()
})

test('the home page ends on a section that links the interactive version, and Contact opens the CV here', async ({ page }) => {
  await page.goto('/')
  const section = page.getByRole('region', { name: 'Interactive version' })
  await expect(section).toContainText('17 game worlds')
  await section.getByRole('link', { name: 'interactive version of this site' }).click()
  await expect(page).toHaveURL(/\/interactive$/)
  await expect(page.locator('[data-world-root]')).toBeAttached()

  await page.goto('/')
  await page.getByRole('region', { name: s.contact }).getByRole('link', { name: labels.actions.cv, exact: true }).click()
  await expect(page).toHaveURL(/\/cv$/)
})

test('the home page links the lessons once, through the blog, and lists none of them itself', async ({ page }) => {
  await page.goto('/')
  const lessons = page.getByRole('region', { name: 'Lessons' })
  await expect(lessons.getByRole('link')).toHaveCount(1)
  await expect(lessons.getByRole('link')).toHaveAttribute('href', '/blog')
  await expect(page.locator('main a[href^="/blog/"]')).toHaveCount(0)
})

test('the home page head names its canonical, its markdown copy and him', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('<link rel="canonical" href="https://alexanderpulido.dev"/>')
  expect(html).toContain('<link rel="alternate" type="text/markdown" href="https://alexanderpulido.dev/index.md"/>')
  const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}')
  expect(jsonLd).toMatchObject({ '@type': 'ProfilePage', url: 'https://alexanderpulido.dev/', mainEntity: { '@type': 'Person', name: fullName } })
})

test('the dark mode switch turns the page dark and the choice holds after a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const html = page.locator('html')
  const toggle = page.getByRole('button', { name: 'Dark mode' })
  await expect(html).toHaveAttribute('data-theme', 'light')
  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
})

test('a first visit follows the system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('/index.md holds every piece of the home page text and every one of its links, and says nothing else', async ({ request }) => {
  const page = readMain(await (await request.get('/')).text())
  const response = await request.get('/index.md')
  expect(response.headers()['content-type']).toContain('text/markdown')
  const markdown = await response.text()

  const flat = squash(markdown)
  expect(page.nodes.filter((text) => !flat.includes(text))).toEqual([])
  expect(markdownPieces(markdown).filter((piece) => !page.text.includes(piece))).toEqual([])
  expect([...new Set(markdownLinks(markdown))].sort()).toEqual([...new Set(page.hrefs)].sort())
  expect(page.nodes.length).toBeGreaterThan(100)
})

test('from the home page to the CV and back, on the home page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('region', { name: s.contact }).getByRole('link', { name: labels.actions.cv, exact: true }).click()
  await expect(page).toHaveURL(/\/cv$/)
  await page.getByRole('link', { name: labels.cvPage.backToSite }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(fullName)
})
