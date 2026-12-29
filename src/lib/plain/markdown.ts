import { contactClosing, contactLinks, experience, headings, interactive, lessonsLine, openSource, person, work, workColumns } from './content'
import type { Inline, Link, Project } from './content'
import { lessonLinks } from './lessons'

const link = ({ label, url }: Link): string => `[${label}](${url})`
const links = (list: Link[]): string => list.map(link).join(', ')
export const inline = (parts: Inline[]): string => parts.map((part) => (typeof part === 'string' ? part : link(part))).join('')

const projectRow = (project: Project): string =>
  `| ${project.years} | ${project.name}: ${project.line} | ${project.role} | ${project.stack} | ${links(project.links)} |`

// The home page as markdown for AI readers, section by section in the page's order, from the same content.
export const homeMarkdown = (): string =>
  [
    `# ${person.name}, ${person.headline}`,
    person.tagline,
    ...person.about,
    links(contactLinks),
    `## ${headings.work}`,
    [`| ${workColumns.join(' | ')} |`, `|${workColumns.map(() => ' --- |').join('')}`, ...work.map(projectRow)].join('\n'),
    `## ${headings.experience}`,
    experience.map((role) => `- ${role.years}: ${role.title}`).join('\n'),
    `## ${headings.openSource}`,
    openSource.map((sentence) => `- ${inline(sentence)}`).join('\n'),
    `## ${headings.lessons}`,
    lessonsLine,
    lessonLinks().map((lesson, index) => `${index + 1}. ${link(lesson)}`).join('\n'),
    `## ${headings.contact}`,
    `${person.contactLine} ${inline(contactClosing)}`,
    `## ${headings.interactive}`,
    inline(interactive.sentence()),
  ].join('\n\n') + '\n'
