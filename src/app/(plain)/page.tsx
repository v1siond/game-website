import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { RememberReturn } from '@/components/RememberReturn'
import { ProfilePageJsonLd } from '@/components/seo/ProfilePageJsonLd'
import { worldCV } from '@/lib/cv/content'
import { yearOf } from '@/lib/cv/cvView'
import { getAllCVData } from '@/lib/cv-data'
import { homePage, type HomeBlock, type HomeLink } from '@/lib/plain/home'
import { pageMetadata } from '@/lib/seo'
import { WORLD_LINK_SCRIPT } from '@/lib/worlds/worldLinks'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getAllCVData('en'), '/')
}

const h2 = 'mb-3 mt-10 font-mono text-lg font-semibold'

function Links({ links }: { links: HomeLink[] }) {
  return (
    <p className="mt-1">
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 && ', '}
          <a href={link.href}>{link.label}</a>
        </span>
      ))}
    </p>
  )
}

// One block of the model in the plain look; src/lib/plain/home.ts writes the same blocks as markdown.
const BLOCK_FOR: { [Kind in HomeBlock['kind']]: (block: Extract<HomeBlock, { kind: Kind }>) => ReactNode } = {
  entry: (block) => (
    <article className="border-b border-line py-3">
      <h3 className="font-bold">{block.title}</h3>
      <Blocks blocks={block.blocks} />
    </article>
  ),
  text: (block) => <p className="mt-1 whitespace-pre-line">{block.text}</p>,
  sentence: (block) => (
    <p className="mt-1">
      {block.parts.map((part) => (typeof part === 'string' ? part : <a key={part.url} href={part.url}>{part.label}</a>))}
    </p>
  ),
  facts: (block) => (
    <dl className="mt-1">
      {block.facts.map((fact) => (
        <div key={`${fact.label}-${fact.value}`} className="flex flex-wrap gap-x-2">
          <dt className="font-semibold">{fact.label}:</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  ),
  bullets: (block) => (
    <>
      <h4 className="mt-2 font-semibold">{block.label}</h4>
      <ul className="list-disc pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  ),
  links: (block) => <Links links={block.links} />,
}

function Blocks({ blocks }: { blocks: HomeBlock[] }) {
  return blocks.map((block, index) => (
    <BlockView key={index} block={block} />
  ))
}

function BlockView({ block }: { block: HomeBlock }) {
  return (BLOCK_FOR[block.kind] as (block: HomeBlock) => ReactNode)(block)
}

// The home page: what the default world shows, from the same content and in the same order, in the plain look;
// an old link to / that names a world goes on to the worlds. /index.md is written from the same model. The page
// is built once per deploy, so the five year cut counts back from the build's year, as the worlds' server
// render does.
export default async function Home() {
  const cv = await getAllCVData('en')
  const { hero, sections } = homePage(worldCV(cv), yearOf(new Date()))

  return (
    <>
      {/* First, so an old link to / naming a world leaves before the page below it is parsed. */}
      <script dangerouslySetInnerHTML={{ __html: WORLD_LINK_SCRIPT }} />
      <ProfilePageJsonLd cv={cv} path="/" />
      <RememberReturn path="/" />

      <main id="main" className="mx-auto max-w-[900px] px-6 pb-12 pt-9">
        <section id="top" className="border-b-2 border-ink pb-5">
          <h1 className="text-[30px] font-bold leading-tight">{hero.name}</h1>
          <p className="mt-1 text-lg">{hero.headline}</p>
          <p className="mt-3">{hero.tagline}</p>
          <p className="mt-1">{hero.line}</p>
          <ul className="mt-4 flex flex-wrap gap-2.5 font-mono" aria-label={sections.find((entry) => entry.id === 'contact')?.title}>
            {hero.actions.map((action) => (
              <li key={action.href}>
                <a href={action.href} className="inline-block rounded border-2 border-current px-3 py-2 font-semibold no-underline hover:underline">
                  {action.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {sections.map((section) => (
          <section key={section.id} id={section.anchor} aria-labelledby={`${section.anchor}-title`} className="scroll-mt-4">
            <h2 id={`${section.anchor}-title`} className={h2}>
              {section.title}
            </h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}
      </main>
    </>
  )
}
