import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test, expect, type Locator, type Page } from '@playwright/test'
import { cvDataFrom, type CVContentFiles, CV_CONTENT_FILES } from '../src/lib/cv/content'
import { viewFor, yearOf } from '../src/lib/cv/cvView'

// The Neon Cyber world against the content files: what the page shows is what content/cv holds, read
// through the same view a world reads, so an edit at /admin never needs this file changed.

const WORLD_ID = 'neon-cyber'

const contentFiles = Object.fromEntries(
  CV_CONTENT_FILES.map((name) => [
    name,
    JSON.parse(readFileSync(join(__dirname, '..', 'content', 'cv', `${name}.json`), 'utf8')),
  ]),
) as CVContentFiles
const cv = cvDataFrom(contentFiles, 'en')
const viewOf = (profession: string) => viewFor(cv, profession, 'world', yearOf(new Date()))

const hero = viewOf('engineer').hero

const engineerSections = viewOf('engineer').sections
const drummerSections = viewOf('drummer').sections
const fighterSections = viewOf('fighter').sections
if (engineerSections.profession !== 'engineer') throw new Error('engineer view expected')
if (drummerSections.profession !== 'drummer') throw new Error('drummer view expected')
if (fighterSections.profession !== 'fighter') throw new Error('fighter view expected')

const LINK_KINDS = ['site', 'app', 'store', 'story'] as const
const expectedProjectLinks = engineerSections.projects.flatMap((project) =>
  LINK_KINDS.map((kind) => project.links[kind]).filter(Boolean),
)

const professionSwitch = (page: Page) => page.getByRole('radiogroup', { name: /profession/i }).first()
const professionOption = (page: Page, name: RegExp) => professionSwitch(page).getByRole('radio', { name })
const projectsRegion = (page: Page) => page.getByRole('region', { name: /projects/i })
const bandsRegion = (page: Page) => page.getByRole('region', { name: /bands/i })
const muayThaiRegion = (page: Page) => page.getByRole('region', { name: /muay thai/i })

async function openNeonCyber(page: Page) {
  await page.addInitScript((id) => localStorage.setItem('portfolio-theme', id), WORLD_ID)
  await page.goto('/interactive')
}

async function expectInFirstScreen(page: Page, locator: Locator) {
  await expect(locator).toBeVisible()
  const box = await locator.boundingBox()
  const viewport = page.viewportSize()!
  expect(box, 'element has a box').not.toBeNull()
  expect(box!.x).toBeGreaterThanOrEqual(0)
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width)
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height)
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 375, height: 812 },
]) {
  test(`at ${viewport.width} wide the first screen shows his name, headline, tagline and both actions, on System Engineer`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport)
    await openNeonCyber(page)

    const options = professionSwitch(page).getByRole('radio')
    await expect(options).toHaveCount(3)
    await expect(options.nth(0)).toHaveAccessibleName(/musician/i)
    await expect(options.nth(1)).toHaveAccessibleName(/system engineer/i)
    await expect(options.nth(2)).toHaveAccessibleName(/martial artist/i)
    await expect(options.nth(1)).toHaveAttribute('aria-checked', 'true')

    await expectInFirstScreen(page, page.getByRole('heading', { level: 1, name: hero.name }))
    // The headline is also a job title in the work list further down, so it is read inside the hero.
    await expectInFirstScreen(page, page.locator('[data-worlds-hero]').getByText(hero.headline, { exact: true }))
    await expectInFirstScreen(page, page.getByText(hero.tagline, { exact: true }).first())
    await expectInFirstScreen(page, page.locator(`a[href="${hero.actions.email.href}"]`).first())
    await expectInFirstScreen(page, page.locator(`a[href="${hero.actions.linkedin.href}"]`).first())
  })
}

test('the projects list carries every project link the content holds for a world, each opening a new tab', async ({
  page,
}) => {
  await openNeonCyber(page)
  const region = projectsRegion(page)
  await expect(region.getByRole('listitem').filter({ has: page.getByRole('heading') })).toHaveCount(
    engineerSections.projects.length,
  )
  const links = region.getByRole('link')
  await expect(links).toHaveCount(expectedProjectLinks.length)
  const hrefs = await links.evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')))
  expect(hrefs).toEqual(expectedProjectLinks)
  for (const target of await links.evaluateAll((anchors) => anchors.map((a) => a.getAttribute('target')))) {
    expect(target).toBe('_blank')
  }
})

test('Musician shows the bands and the local bands line, and no projects', async ({ page }) => {
  await openNeonCyber(page)
  await professionOption(page, /musician/i).click()
  const region = bandsRegion(page)
  for (const band of drummerSections.bands) {
    await expect(region.getByRole('heading', { name: band.name, exact: true })).toBeVisible()
  }
  await expect(region.getByText(drummerSections.musician.line)).toBeVisible()
  await expect(projectsRegion(page)).toHaveCount(0)
})

test('Martial Artist shows the Muay Thai record, and no bands, projects or BJJ', async ({ page }) => {
  await openNeonCyber(page)
  await professionOption(page, /martial artist/i).click()
  const region = muayThaiRegion(page)
  const { primary } = fighterSections.martialArts
  // The section heading is Muay Thai; his title reads under it as the record's first line.
  await expect(region.getByRole('heading', { name: 'Muay Thai', exact: true })).toBeVisible()
  await expect(region.getByText(primary.title, { exact: true })).toBeVisible()
  await expect(region.getByText(primary.rank)).toBeVisible()
  await expect(region.getByText(primary.dojo, { exact: false }).first()).toBeVisible()
  for (const achievement of primary.achievements) {
    await expect(region.getByText(achievement)).toBeVisible()
  }
  await expect(bandsRegion(page)).toHaveCount(0)
  await expect(projectsRegion(page)).toHaveCount(0)
  await expect(page.locator('body')).not.toContainText(/BJJ|blue belt|purple belt/i)
})

test('from Neon Cyber to the CV and back, still in Neon Cyber on the same profession', async ({ page }) => {
  await openNeonCyber(page)
  await professionOption(page, /martial artist/i).click()
  await page.locator('a[href="/cv"]').first().click()
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.getByRole('link', { name: 'Back to the site' })).toHaveAttribute('href', '/interactive')
  await page.getByRole('link', { name: 'Back to the site' }).click()
  await expect(page).toHaveURL(/\/interactive$/)
  await expect(professionOption(page, /martial artist/i)).toHaveAttribute('aria-checked', 'true')
  await expect(muayThaiRegion(page)).toBeVisible()
})
