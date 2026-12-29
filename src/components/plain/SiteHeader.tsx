import Link from 'next/link'
import { BLOG_PATH } from '@/lib/blog/links'
import { headings, person } from '@/lib/plain/content'
import { ThemeSwitch } from './ThemeSwitch'

// The bar every plain page shares. The links name the home page's sections by full path, so they work from a
// lesson too, and Lessons opens the blog.
const sections = [
  { href: '/#work', label: headings.work },
  { href: '/#experience', label: headings.experience },
  { href: '/#open-source', label: headings.openSource },
  { href: BLOG_PATH, label: headings.lessons },
  { href: '/#contact', label: headings.contact },
]

export function SiteHeader() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-bar focus:p-3">
        Skip to content
      </a>
      <header className="border-b border-line bg-bar font-mono">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-5 gap-y-1 px-6 py-1.5">
          <Link href="/" className="mr-auto py-2.5 font-bold text-ink no-underline">
            {person.name}
          </Link>
          <nav aria-label="Sections">
            <ul className="flex flex-wrap gap-x-5">
              {sections.map((section) => (
                <li key={section.href}>
                  <a href={section.href} className="inline-block py-2.5">
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeSwitch />
        </div>
      </header>
    </>
  )
}
