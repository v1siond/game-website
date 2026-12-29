import { CV_PATHS, locales } from '@/i18n/config'
import type { CVData } from './cv/content'
import { absoluteUrl, siteDescription, siteTitle } from './seo'
import type { PostMeta } from './blog/post'
import { postPath } from './blog/links'
import { headings, interactive, type Inline } from './plain/content'
import { pages, type Page } from './plain/pages'

type LlmsFacts = Pick<CVData, 'fullName' | 'professionalSummary' | 'contact' | 'techStack' | 'services' | 'labels'>

// /llms.txt in the llmstxt.org shape: one H1, a summary blockquote, then H2 sections of Markdown lists, built from
// the CV content so an edit at /admin changes it too: the home page and its markdown copy, the blog and every
// lesson with theirs, the interactive version, the CV in every language, the services and the posts.

const copyEntry = (title: string, path: string, markdownPath: string, description: string): string[] => [
  `- [${title}](${absoluteUrl(path)}): ${description}`,
  `- [${title}, as markdown](${absoluteUrl(markdownPath)}): The same page in plain markdown.`,
]

const pageEntries = (list: Page[]): string[] => list.flatMap((page) => copyEntry(page.title, page.path, page.markdownPath, page.description))

const plainText = (parts: Inline[]): string => parts.map((part) => (typeof part === 'string' ? part : part.label)).join('')

const cvLinks = ({ labels }: LlmsFacts): string[] =>
  locales.map((locale) => `- [${labels.actions.cv} (${labels.languages[locale]})](${absoluteUrl(CV_PATHS[locale])})`)

const serviceLines = ({ services }: LlmsFacts): string[] => services.map((service) => `- ${service.title}: ${service.line}`)

// The posts the build lists (drafts never reach a production build), or no section with none.
const postSection = ({ labels }: LlmsFacts, posts: readonly PostMeta[]): string[] => {
  if (posts.length === 0) return []
  return [`## ${labels.sections.posts}`, '', ...posts.map((post) => `- [${post.title}](${absoluteUrl(postPath(post.slug))}): ${post.description}`), '']
}

/** The text AI crawlers read at /llms.txt. */
export function llmsText(cv: LlmsFacts, posts: readonly PostMeta[]): string {
  const all = pages(cv.fullName)
  return [
    `# ${cv.fullName}`,
    '',
    `> ${siteDescription(cv)}`,
    '',
    cv.professionalSummary.bio,
    '',
    '## Pages',
    '',
    ...copyEntry(siteTitle(cv), '/', '/index.md', siteDescription(cv)),
    ...pageEntries(all.filter((page) => page.kind === 'page')),
    `- [${headings.interactive}](${absoluteUrl(interactive.link.url)}): ${plainText(interactive.sentence())}`,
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
  ].join('\n')
}
