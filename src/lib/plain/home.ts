import { BLOG_PATH } from '@/lib/blog/links'
import type { WorldCV } from '@/lib/cv/content'
import { aboutBlock, aboutFacts, jobCard, projectCard, ventureCard, viewFor } from '@/lib/cv/cvView'
import { fillLabel, type Labels } from '@/lib/cv/labels'
import { everySection, type SectionId, type SlotOf } from '@/lib/cv/sectionPlan'
import { drumsSince, muayThaiFacts, shownUrl, yearCount, yearSpan } from '@/lib/cv/sectionText'
import { siteLinks } from '@/lib/cv/siteLinks'
import { DEFAULT_PROFESSION } from '@/lib/cv/professions'
import { headings, interactive, lessonsChrome, lessonsLine, type Inline } from './content'

// The home page as data: what the default world shows (everySection over the site's own content, the labels'
// titles and the worlds' anchors), in its order, then the lessons, contact and the interactive version. The page
// and its markdown copy (/index.md) both render this one model, so they say the same thing in the same order.

export type HomeLink = { label: string; href: string }

export type HomeBlock =
  | { kind: 'entry'; title: string; blocks: HomeBlock[] }
  | { kind: 'text'; text: string }
  | { kind: 'sentence'; parts: Inline[] }
  | { kind: 'facts'; facts: { label: string; value: string }[] }
  | { kind: 'bullets'; label: string; items: string[] }
  | { kind: 'links'; links: HomeLink[] }

export type HomeSectionId = SectionId | 'lessons' | 'contact' | 'interactive'

export type HomeSection = { id: HomeSectionId; anchor: string; title: string; blocks: HomeBlock[] }

export type HomeHero = { name: string; headline: string; tagline: string; line: string; actions: HomeLink[] }

export type HomePage = { hero: HomeHero; sections: HomeSection[] }

// The anchor of each section, the one every world gives it (EraPostcards/scenes.ts, ArtDeco/scenes.tsx), so an old
// link such as /#about lands on the same section here. A test holds this map to the default world's.
const ANCHOR: Record<HomeSectionId, string> = {
  about: 'about',
  work: 'work',
  tech: 'tech',
  services: 'services',
  projects: 'projects',
  ventures: 'ventures',
  bands: 'bands',
  muayThai: 'muay-thai',
  lessons: 'lessons',
  contact: 'contact',
  interactive: 'interactive',
}

// Blocks with nothing in them are left out, the way each world's lists render nothing for an empty list. A text
// with blank lines in it (the bio) is one paragraph per part, as the CV page shows it.
const text = (value: string): HomeBlock[] =>
  value
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim())
    .map((paragraph) => ({ kind: 'text', text: paragraph }))
const labelled = (label: string, value: string): HomeBlock[] => (value ? [{ kind: 'text', text: `${label}: ${value}` }] : [])
const bullets = (label: string, items: string[]): HomeBlock[] => (items.length > 0 ? [{ kind: 'bullets', label, items }] : [])
const tags = (label: string, items: readonly string[]): HomeBlock[] => labelled(label, items.join(', '))
const links = (list: HomeLink[]): HomeBlock[] => (list.length > 0 ? [{ kind: 'links', links: list }] : [])
const entry = (title: string, blocks: HomeBlock[]): HomeBlock => ({ kind: 'entry', title, blocks })

// What each section shows of its slot: the fields the default world's cards show (EraPostcards/sections.tsx).
const BLOCKS_FOR: { [Id in SectionId]: (slot: SlotOf<Id>, cv: WorldCV, labels: Labels) => HomeBlock[] } = {
  about: (_slot, cv, labels) => {
    const block = aboutBlock(cv.professionalSummary)
    const facts = aboutFacts(block, labels.about)
    return [...text(block.bio), ...(facts.length > 0 ? [{ kind: 'facts', facts } as const] : []), ...bullets(labels.cards.keyAchievements, block.highlights)]
  },
  work: ({ jobs }, _cv, labels) =>
    jobs.map((job) => {
      const card = jobCard(job, labels.years)
      return entry(card.title, [
        ...text(card.years),
        ...text(`${card.company}, ${card.location}`),
        ...text(card.description),
        ...bullets(labels.cards.keyAchievements, card.highlights),
        ...tags(labels.cards.skillsUsed, card.skills),
      ])
    }),
  tech: ({ categories }, _cv, labels) =>
    categories.map((category) => entry(category.name, tags(fillLabel(labels.cards.categoryTechnologies, { name: category.name }), category.items))),
  services: ({ services }) => services.map((service) => entry(service.title, text(service.line))),
  projects: ({ projects }, _cv, labels) =>
    projects.map((project) => {
      const card = projectCard(project, labels)
      return entry(card.name, [
        ...text(card.years),
        ...text(card.tagline),
        ...text(card.role),
        ...text(card.description),
        ...labelled(labels.cards.impact, card.impact),
        ...bullets(labels.cards.details, card.details),
        ...tags(labels.cards.technologiesUsed, card.techStack),
        ...(card.links.length > 0 ? links(card.links) : text(labels.links.noPublicLink)),
      ])
    }),
  ventures: ({ companies }, _cv, labels) =>
    companies.map((company) => {
      const card = ventureCard(company)
      return entry(card.name, [
        ...(card.featured ? text(labels.cards.ownProduct) : []),
        ...text(card.tagline),
        ...text(card.description),
        ...tags(labels.sections.services, card.services),
        ...(card.url ? links([{ label: shownUrl(card.url), href: card.url }]) : []),
      ])
    }),
  bands: ({ musician, bands }, _cv, labels) => [
    ...text(`${drumsSince(musician, labels.years)}, ${yearCount(musician.yearsPlaying, labels.years)}`),
    ...text(musician.line),
    ...bands.map((band) =>
      entry(band.name, [
        ...text(yearSpan(band, labels.years)),
        ...text(band.current ? `${band.role}, ${labels.navigation.active}` : band.role),
        ...(band.release ? labelled(labels.links.released, band.release) : []),
        ...(band.url ? links([{ label: shownUrl(band.url), href: band.url }]) : []),
      ]),
    ),
  ],
  muayThai: ({ martialArts }, _cv, labels) => [
    entry(martialArts.primary.title, [
      { kind: 'facts', facts: muayThaiFacts(martialArts, labels) },
      ...bullets(labels.record.achievements, martialArts.primary.achievements),
    ]),
  ],
}

const blocksOf = <Id extends SectionId>(slot: SlotOf<Id>, cv: WorldCV): HomeBlock[] =>
  (BLOCKS_FOR[slot.id] as (slot: SlotOf<Id>, cv: WorldCV, labels: Labels) => HomeBlock[])(slot, cv, cv.labels)

const section = (id: HomeSectionId, title: string, blocks: HomeBlock[]): HomeSection => ({ id, anchor: ANCHOR[id], title, blocks })

/** The home page of `year` (the five year cut of the worlds counts back from it). */
export function homePage(cv: WorldCV, year: number): HomePage {
  const { hero } = viewFor(cv, DEFAULT_PROFESSION, 'world', year)
  const { actions, sections } = cv.labels
  const contactActions: HomeLink[] = [
    { label: actions.emailMe, href: hero.actions.email.href },
    { label: actions.linkedin, href: hero.actions.linkedin.href },
  ]
  const cvLink = siteLinks(cv.labels, 'engine').cv
  return {
    hero: { name: hero.name, headline: hero.headline, tagline: hero.tagline, line: hero.line, actions: contactActions },
    sections: [
      ...everySection(cv, year).map((slot) => section(slot.id, sections[slot.titleKey], blocksOf(slot, cv))),
      section('lessons', headings.lessons, [...text(lessonsLine), ...links([{ label: lessonsChrome.allLessons, href: BLOG_PATH }])]),
      section('contact', sections.contact, [...text(hero.line), ...links([...contactActions, { label: cvLink.label, href: cvLink.linkProps.href }])]),
      section('interactive', headings.interactive, [{ kind: 'sentence', parts: interactive.sentence() }]),
    ],
  }
}

const mdLink = ({ label, href }: HomeLink): string => `[${label}](${href})`
const mdInline = (parts: Inline[]): string => parts.map((part) => (typeof part === 'string' ? part : mdLink({ label: part.label, href: part.url }))).join('')

// One block as markdown, an entry's title one heading level under its section's.
const MARKDOWN_FOR: { [Kind in HomeBlock['kind']]: (block: Extract<HomeBlock, { kind: Kind }>) => string } = {
  entry: (block) => [`### ${block.title}`, ...block.blocks.map(blockMarkdown)].join('\n\n'),
  text: (block) => block.text,
  sentence: (block) => mdInline(block.parts),
  facts: (block) => block.facts.map((fact) => `- ${fact.label}: ${fact.value}`).join('\n'),
  bullets: (block) => [`#### ${block.label}`, block.items.map((item) => `- ${item}`).join('\n')].join('\n\n'),
  links: (block) => block.links.map(mdLink).join(', '),
}

function blockMarkdown(block: HomeBlock): string {
  return (MARKDOWN_FOR[block.kind] as (block: HomeBlock) => string)(block)
}

/** /index.md: the home page as markdown for AI readers, from the same model as the page. */
export function homeMarkdown(cv: WorldCV, year: number): string {
  const { hero, sections } = homePage(cv, year)
  return (
    [
      `# ${hero.name}`,
      hero.headline,
      hero.tagline,
      hero.line,
      hero.actions.map(mdLink).join(', '),
      ...sections.flatMap((entrySection) => [`## ${entrySection.title}`, ...entrySection.blocks.map(blockMarkdown)]),
    ].join('\n\n') + '\n'
  )
}
