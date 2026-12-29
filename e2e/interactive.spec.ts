import { test, expect } from '@playwright/test'

// The worlds moved from / to /interactive. An old link to / that names a world (?capture=<id>) or a profession
// (?profession=<id>) still reaches it; ?profession= is also covered in profession-default.spec.ts.

test('/interactive opens the default world, which links the CV', async ({ page }) => {
  await page.goto('/interactive')
  await expect(page.locator('[data-world-root]')).toBeAttached()
  await expect(page.locator('a[href="/cv"]').first()).toBeVisible()
})

test('/interactive opens the world a returning visitor picked before', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'medieval-fantasy'))
  await page.goto('/interactive')
  await expect(page.getByRole('group', { name: 'Medieval Fantasy', exact: true })).toBeVisible()
})

test('an old link to / that names a world opens that world at /interactive', async ({ page }) => {
  await page.goto('/?capture=dark-fantasy')
  await expect(page).toHaveURL(/\/interactive\?capture=dark-fantasy$/)
  await expect(page.getByRole('group', { name: 'Dark Fantasy', exact: true })).toBeVisible()
})

test('an old link to / that names a profession keeps it at /interactive', async ({ request }) => {
  const response = await request.get('/?profession=drummer', { maxRedirects: 0 })
  expect(response.status()).toBe(307)
  expect(response.headers().location).toBe('/interactive?profession=drummer')
})

test('the worlds page names its own canonical', async ({ request }) => {
  const html = await (await request.get('/interactive')).text()
  expect(html).toContain('<link rel="canonical" href="https://alexanderpulido.dev/interactive"/>')
})
