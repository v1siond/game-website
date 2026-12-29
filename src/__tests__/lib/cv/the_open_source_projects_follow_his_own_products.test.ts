import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { CV_CONTENT_FILES, cvDataFrom, type CVContentFiles } from '@/lib/cv/content'
import { locales } from '@/i18n/config'

// His three open source projects are in the site's own project list, in every language, right after Nebulith,
// so the home page, the worlds and the CV read them from one place.
const files = Object.fromEntries(
  CV_CONTENT_FILES.map((name) => [name, JSON.parse(readFileSync(join(process.cwd(), 'content', 'cv', `${name}.json`), 'utf8'))]),
) as CVContentFiles

describe.each(locales)('the projects in %s', (locale) => {
  const projects = [...cvDataFrom(files, locale).projects].sort((a, b) => a.position - b.position)
  const ids = projects.map((project) => project.id)

  it('list Live Review, LLMTML and the agents wall right after Nebulith', () => {
    const nebulith = ids.indexOf('nebulith')
    expect(ids.slice(nebulith + 1, nebulith + 4)).toEqual(['live-review', 'llmtml', 'agents-wall'])
  })

  it('link each one to its public repository, with a tagline and a description', () => {
    for (const id of ['live-review', 'llmtml', 'agents-wall']) {
      const project = projects.find((entry) => entry.id === id)!
      expect(project.links.site).toBe(`https://github.com/v1siond/${id}`)
      expect(project.tagline).not.toBe('')
      expect(project.description).not.toBe('')
    }
  })

  it('keep every position once', () => {
    expect(new Set(projects.map((project) => project.position)).size).toBe(projects.length)
  })
})
