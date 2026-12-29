import type { Metadata } from 'next'
import { RememberReturn } from '@/components/RememberReturn'
import {
  contactClosing,
  contactLinks,
  experience,
  headings,
  homeMeta,
  interactive,
  lessonsLine,
  openSource,
  person,
  work,
  workColumns,
  type Inline,
  type Link,
  type Project,
} from '@/lib/plain/content'
import { homeJsonLd } from '@/lib/plain/jsonLd'
import { lessonLinks } from '@/lib/plain/lessons'
import { pageAt, shareImage } from '@/lib/plain/pages'
import { jsonLdHtml } from '@/lib/seo'
import { WORLD_LINK_SCRIPT } from '@/lib/worlds/worldLinks'

const home = pageAt('/')
const images = [shareImage(homeMeta.title)]

export const metadata: Metadata = {
  title: homeMeta.title,
  description: homeMeta.description,
  alternates: { canonical: home.path, types: { 'text/markdown': home.markdownPath } },
  openGraph: { type: 'profile', url: home.path, siteName: person.name, title: homeMeta.title, description: homeMeta.description, firstName: person.givenName, lastName: person.familyName, locale: 'en_US', images },
  twitter: { card: 'summary_large_image', title: homeMeta.title, description: homeMeta.description, images },
}

const h2 = 'mb-2 mt-9 font-mono text-base font-semibold'
const rowLine = 'border-b border-line'

function Links({ links }: { links: Link[] }) {
  return links.map((link, index) => (
    <span key={link.url}>
      {index > 0 && ', '}
      <a href={link.url}>{link.label}</a>
    </span>
  ))
}

function Sentence({ parts }: { parts: Inline[] }) {
  return parts.map((part) => (typeof part === 'string' ? part : <a key={part.url} href={part.url}>{part.label}</a>))
}

function ProjectName({ project }: { project: Project }) {
  const [first] = project.links
  return first ? <a href={first.url}>{project.name}</a> : project.name
}

function WorkRow({ project }: { project: Project }) {
  const cell = 'py-2 pr-3 align-top max-md:block max-md:p-0 max-md:py-0.5'
  return (
    <tr className={`${rowLine} max-md:block max-md:py-2`}>
      <td className={`${cell} whitespace-nowrap font-mono text-muted`}>{project.years}</td>
      <td className={cell}>
        <ProjectName project={project} />
        <br />
        {project.line}
      </td>
      <td className={cell}>{project.role}</td>
      <td className={`${cell} text-muted`}>{project.stack}</td>
      <td className={`${cell} break-words`}>
        <Links links={project.links} />
      </td>
    </tr>
  )
}

// The home page: who he is, the projects, the experience, open source, the lessons, how to reach him, and the way
// to the interactive worlds; an old link to / that names a world goes on to the worlds. Every word is in
// src/lib/plain/content.ts, which /index.md is built from too.
export default function Home() {
  return (
    <>
      {/* First, so an old link to / naming a world leaves before the page below it is parsed. */}
      <script dangerouslySetInnerHTML={{ __html: WORLD_LINK_SCRIPT }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(homeJsonLd()) }} />
      <RememberReturn path="/" />

      <main id="main" className="mx-auto max-w-[1160px] px-6 pb-12 pt-9">
        <div className="grid grid-cols-[1.3fr_1fr] items-end gap-8 border-b-2 border-ink pb-5 max-md:grid-cols-1 max-md:gap-5">
          <div>
            <h1 className="text-[30px] font-bold leading-tight">
              {person.name}, {person.headline}
            </h1>
            <p className="mt-1">{person.tagline}</p>
            {person.about.map((paragraph) => (
              <p key={paragraph} className="mt-1">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="font-mono">
            <ul className="flex flex-wrap gap-2.5" aria-label="Contact">
              {contactLinks.map((link) => (
                <li key={link.url}>
                  <a href={link.url} className="inline-block rounded border-2 border-current px-3 py-2 font-semibold no-underline hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="work">
          <h2 id="work" className={h2}>
            {headings.work}
          </h2>
          <table className="w-full border-collapse text-left" aria-labelledby="work">
            <thead className="max-md:sr-only">
              <tr className={rowLine}>
                {workColumns.map((column) => (
                  <th key={column} scope="col" className="py-2 pr-3 font-mono font-semibold text-muted">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {work.map((project) => (
                <WorkRow key={project.name} project={project} />
              ))}
            </tbody>
          </table>
        </section>

        <div className="grid grid-cols-2 gap-9 max-md:grid-cols-1 max-md:gap-0">
          <section aria-labelledby="experience">
            <h2 id="experience" className={h2}>
              {headings.experience}
            </h2>
            <ul>
              {experience.map((role) => (
                <li key={role.title} className={`${rowLine} grid grid-cols-[8.5rem_1fr] gap-x-3 py-1.5 max-sm:grid-cols-1`}>
                  <span className="font-mono text-muted">{role.years}</span>
                  <span>{role.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <div>
            <section aria-labelledby="open-source">
              <h2 id="open-source" className={h2}>
                {headings.openSource}
              </h2>
              <ul>
                {openSource.map((sentence, index) => (
                  <li key={index} className={`${rowLine} py-1.5`}>
                    <Sentence parts={sentence} />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="lessons">
              <h2 id="lessons" className={h2}>
                {headings.lessons}
              </h2>
              <p>{lessonsLine}</p>
              <ol className="mt-1 list-decimal pl-6">
                {lessonLinks().map((lesson) => (
                  <li key={lesson.url} className="py-0.5">
                    <a href={lesson.url}>{lesson.label}</a>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <section aria-labelledby="contact">
          <h2 id="contact" className={h2}>
            {headings.contact}
          </h2>
          <p>
            {person.contactLine} <Sentence parts={contactClosing} />
          </p>
        </section>

        <section aria-labelledby="interactive">
          <h2 id="interactive" className={h2}>
            {headings.interactive}
          </h2>
          <p>
            <Sentence parts={interactive.sentence()} />
          </p>
        </section>
      </main>
    </>
  )
}
