import { test, expect } from '@playwright/test'
import { markdownLinks, markdownPieces, readMain } from './support/pageText'

// The plain page is the home of the site; the worlds moved to /interactive and the home page links them.

const SECTIONS = ['Projects', 'Experience', 'Open source', 'Lessons', 'Contact', 'Interactive version']

test('the home page is the plain page: one h1, its sections in order, no world', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alexander Pulido, Senior Full Stack Developer')
  await expect(page.locator('main h2')).toHaveText(SECTIONS)
  await expect(page.locator('[data-world-root]')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Sections' })).toBeVisible()
})

test('the home page ends on a section that links the interactive version, and its CV button opens /cv here', async ({ page }) => {
  await page.goto('/')
  const section = page.getByRole('region', { name: 'Interactive version' })
  await expect(section).toContainText('17 game worlds')
  await section.getByRole('link', { name: 'interactive version of this site' }).click()
  await expect(page).toHaveURL(/\/interactive$/)
  await expect(page.locator('[data-world-root]')).toBeAttached()

  await page.goto('/')
  await page.getByRole('list', { name: 'Contact' }).getByRole('link', { name: 'CV', exact: true }).click()
  await expect(page).toHaveURL(/\/cv$/)
})

test('the home page head names its canonical, its markdown copy and the person', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('<link rel="canonical" href="https://alexanderpulido.dev"/>')
  expect(html).toContain('<link rel="alternate" type="text/markdown" href="https://alexanderpulido.dev/index.md"/>')
  const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}')
  expect(jsonLd['@graph'].find((node: { '@type': string }) => node['@type'] === 'Person')).toMatchObject({ name: 'Alexander Pulido' })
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

  expect(page.nodes.filter((text) => !markdown.includes(text))).toEqual([])
  expect(markdownPieces(markdown).filter((piece) => !page.text.includes(piece))).toEqual([])
  expect([...new Set(markdownLinks(markdown))].sort()).toEqual([...new Set(page.hrefs)].sort())
  expect(page.nodes.length).toBeGreaterThan(100)
})

test('from the home page to the CV and back, on the home page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('list', { name: 'Contact' }).getByRole('link', { name: 'CV', exact: true }).click()
  await expect(page).toHaveURL(/\/cv$/)
  await page.getByRole('link', { name: 'Back to the site' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alexander Pulido, Senior Full Stack Developer')
})
