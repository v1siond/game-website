import Link from 'next/link'
import { BLOG_PATH } from '@/lib/blog/links'
import { getAllCVData } from '@/lib/cv-data'
import { headings } from '@/lib/plain/content'
import { ThemeSwitch } from './ThemeSwitch'

// The bar every plain page shares: his name, the home page's main sections by their CV titles and the anchors the
// worlds use (full paths, so they work from a lesson too), the blog, and the dark mode switch.
export async function SiteHeader() {
  const { fullName, labels } = await getAllCVData('en')
  const { sections } = labels
  const links = [
    { href: '/#about', label: sections.about },
    { href: '/#work', label: sections.workExperience },
    { href: '/#projects', label: sections.projects },
    { href: BLOG_PATH, label: headings.lessons },
    { href: '/#contact', label: sections.contact },
  ]
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-bar focus:p-3">
        {labels.navigation.skipToContent}
      </a>
      <header className="border-b border-line bg-bar font-mono">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-5 gap-y-1 px-6 py-1.5">
          <Link href="/" className="mr-auto py-2.5 font-bold text-ink no-underline">
            {fullName}
          </Link>
          <nav aria-label={labels.hud.sectionTabs}>
            <ul className="flex flex-wrap gap-x-5">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-block py-2.5">
                    {link.label}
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
