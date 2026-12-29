import { CV_PATHS, locales } from '@/i18n/config'
import type { CVData } from './cv/content'
import { absoluteUrl } from './seo'
import type { PostMeta } from './blog/post'
import { postPath } from './blog/links'
import { headings, interactive, openSource, person, profiles } from './plain/content'
import { inline } from './plain/markdown'
import { pages, type Page } from './plain/pages'

type LlmsFacts = Pick<CVData, 'services' | 'labels'>

// /llms.txt in the llmstxt.org shape: one H1, a summary blockquote, then H2 sections of Markdown lists. The
// summary, the pages and the lessons come from the plain home page's content; the CV, the services and the posts
// from the Decap content, so an edit at /admin changes them too.

const pageEntries = (list: Page[]): string[] =>
  list.flatMap((page) => [
    `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`,
    `- [${page.title}, as markdown](${absoluteUrl(page.markdownPath)}): The same page in plain markdown.`,
  ])

const interactiveEntry = (): string => `- [${headings.interactive}](${absoluteUrl(interactive.link.url)}): ${inline(interactive.sentence())}`

const cvLinks = ({ labels }: LlmsFacts): string[] =>
  locales.map((locale) => `- [${labels.actions.cv} (${labels.languages[locale]})](${absoluteUrl(CV_PATHS[locale])})`)

const serviceLines = ({ services }: LlmsFacts): string[] => services.map((service) => `- ${service.title}: ${service.line}`)

// The posts the build lists (drafts never reach a production build), or no section with none.
const postSection = ({ labels }: LlmsFacts, posts: readonly PostMeta[]): string[] => {
  if (posts.length === 0) return []
  return [`## ${labels.sections.posts}`, '', ...posts.map((post) => `- [${post.title}](${absoluteUrl(postPath(post.slug))}): ${post.description}`), '']
}

/** The text AI crawlers read at /llms.txt: who he is, the home page, the blog and every lesson with their markdown
 *  copies, the interactive version, his CV in each language, what he offers, the posts it is given, his profiles
 *  and his open source work. */
export function llmsText(cv: LlmsFacts, posts: readonly PostMeta[]): string {
  const all = pages()
  return [
    `# ${person.name}`,
    '',
    `> ${person.headline}. ${person.tagline}`,
    '',
    person.about.join(' '),
    '',
    '## Pages',
    '',
    ...pageEntries(all.filter((page) => page.kind === 'page')),
    interactiveEntry(),
    '',
    `## ${headings.lessons}`,
    '',
    ...pageEntries(all.filter((page) => page.kind === 'lesson')),
    '',
    `## ${cv.labels.actions.cv}`,
    '',
    ...cvLinks(cv),
    '',
    `## ${cv.labels.sections.services}`,
    '',
    ...serviceLines(cv),
    '',
    ...postSection(cv, posts),
    '## Profiles',
    '',
    ...[profiles.linkedin, profiles.github].map((entry) => `- [${entry.label}](${entry.url})`),
    '',
    `## ${headings.openSource}`,
    '',
    ...openSource.map((sentence) => `- ${inline(sentence)}`),
    '',
  ].join('\n')
}
