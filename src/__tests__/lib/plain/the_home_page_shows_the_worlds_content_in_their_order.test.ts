import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { CV_CONTENT_FILES, cvDataFrom, worldCV, type CVContentFiles } from '@/lib/cv/content'
import { everySection } from '@/lib/cv/sectionPlan'
import { homeMarkdown, homePage } from '@/lib/plain/home'
import { SCENE_DEFS } from '@/components/themes/EraPostcards/scenes'

// The home page shows what the default world shows, from the same content and in the same order; only the look
// is plain. Its markdown copy is written from the same model, so the two can't drift.
const files = Object.fromEntries(
  CV_CONTENT_FILES.map((name) => [name, JSON.parse(readFileSync(join(process.cwd(), 'content', 'cv', `${name}.json`), 'utf8'))]),
) as CVContentFiles
const cv = worldCV(cvDataFrom(files, 'en'))
const YEAR = 2026
const page = homePage(cv, YEAR)
const markdown = homeMarkdown(cv, YEAR)
const { sections } = cv.labels

describe('homePage', () => {
  it('opens with his name, the headline, the tagline and the contact line, as the default world does', () => {
    expect(page.hero).toMatchObject({ name: cv.fullName, headline: cv.professionalSummary.headline, tagline: cv.professionalSummary.tagline })
    expect(page.hero.line).toBe(`${cv.contact.availability} ${cv.contact.line}`)
  })

  it("shows the worlds' sections in their order, then the lessons, contact and the interactive version", () => {
    expect(page.sections.map((section) => section.id)).toEqual([
      ...everySection(cv, YEAR).map((slot) => slot.id),
      'lessons',
      'contact',
      'interactive',
    ])
    expect(page.sections.slice(0, 8).map((section) => section.title)).toEqual([
      sections.about, sections.workExperience, sections.techStack, sections.services, sections.projects, sections.ventures, sections.bands, sections.muayThai,
    ])
  })

  it('puts each section at the anchor the worlds use, so /#about lands on About', () => {
    for (const section of page.sections.filter((entry) => entry.id in SCENE_DEFS)) {
      expect(section.anchor).toBe(SCENE_DEFS[section.id as keyof typeof SCENE_DEFS].anchor)
    }
    expect(page.sections.find((section) => section.id === 'contact')?.anchor).toBe(SCENE_DEFS.contact.anchor)
  })

  it('lists every job, project, venture and band the default world shows, in its order', () => {
    const titlesOf = (id: string) => page.sections.find((section) => section.id === id)!.blocks.filter((block) => block.kind === 'entry').map((block) => block.kind === 'entry' && block.title)
    const slots = everySection(cv, YEAR)
    const slot = <Id extends string>(id: Id) => slots.find((entry) => entry.id === id)!
    expect(titlesOf('work')).toEqual((slot('work') as { jobs: { title: string }[] }).jobs.map((job) => job.title))
    expect(titlesOf('projects')).toEqual((slot('projects') as { projects: { name: string }[] }).projects.map((project) => project.name))
    expect(titlesOf('ventures')).toEqual((slot('ventures') as { companies: { name: string }[] }).companies.map((company) => company.name))
    expect(titlesOf('bands')).toEqual((slot('bands') as { bands: { name: string }[] }).bands.map((band) => band.name))
  })
})

describe('homeMarkdown', () => {
  const headings = markdown.split('\n').filter((line) => /^#{1,2} /.test(line))

  it('opens with his name as the one h1, then one h2 per section of the page, in its order', () => {
    expect(headings[0]).toBe(`# ${cv.fullName}`)
    expect(headings.slice(1)).toEqual(page.sections.map((section) => `## ${section.title}`))
  })

  it('links the CV, every lesson through the blog and the interactive version on this site', () => {
    expect(markdown).toContain(`[${cv.labels.actions.cv}](/cv)`)
    expect(markdown).toContain('](/blog)')
    expect(markdown).toContain('](/interactive)')
  })

  it('carries the bio and every job title from the content', () => {
    expect(markdown).toContain(cv.professionalSummary.bio)
    for (const job of cv.workExperience.filter((entry) => !entry.endDate || entry.endDate.getUTCFullYear() >= YEAR - 5)) expect(markdown).toContain(job.title)
  })
})
