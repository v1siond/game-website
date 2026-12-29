import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test, expect } from '@playwright/test'

// llms.txt, the sitemap and robots name the new pages and keep the old ones.

const lessons: { slug: string }[] = JSON.parse(readFileSync(join(process.cwd(), 'content', 'lessons', 'posts.json'), 'utf8'))
const SITE = 'https://alexanderpulido.dev'

test('llms.txt lists the home page, the blog, every lesson, the CV and the interactive version', async ({ request }) => {
  const text = await (await request.get('/llms.txt')).text()
  for (const path of ['/', '/index.md', '/blog', '/blog/index.md', '/interactive', '/cv', '/es/cv', '/it/cv']) {
    expect(text, path).toContain(`(${SITE}${path})`)
  }
  for (const lesson of lessons) {
    expect(text).toContain(`(${SITE}/blog/${lesson.slug})`)
    expect(text).toContain(`(${SITE}/blog/${lesson.slug}/index.md)`)
  }
})

test('the sitemap lists the new pages and the old ones', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const path of ['/', '/interactive', '/blog', '/cv', '/es/cv', '/it/cv']) expect(xml, path).toContain(`<loc>${SITE}${path}</loc>`)
  for (const lesson of lessons) expect(xml).toContain(`<loc>${SITE}/blog/${lesson.slug}</loc>`)
})

test('robots lets crawlers in and names the sitemap', async ({ request }) => {
  const text = await (await request.get('/robots.txt')).text()
  expect(text).toContain('Allow: /')
  expect(text).toContain(`Sitemap: ${SITE}/sitemap.xml`)
})
