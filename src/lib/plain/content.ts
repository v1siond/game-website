import { WORLDS } from '@/lib/worlds/registry'
import { INTERACTIVE_PATH } from '@/lib/worlds/worldLinks'
import { CV_PATHS, defaultLocale } from '@/i18n/config'

// Every sentence of the plain home page. The page, its markdown copy, the JSON-LD, llms.txt and the sitemap read
// from here, so they never differ. A claim stays only where the live CV at /cv says it, in its words; roles, years
// and product lines it doesn't carry follow the career references. Every outside address answered 200 on 29
// December 2026; truthsocial.com answered 403, so the Truth Social row has no link.

export type Link = { label: string; url: string }

// A sentence made of plain text and links, written out the same way by the page and the markdown copy.
export type Inline = string | Link

export type Project = {
  name: string
  line: string
  role: string
  years: string
  stack: string
  links: Link[]
}

export type Role = { years: string; title: string }

export const person = {
  name: 'Alexander Pulido',
  givenName: 'Alexander',
  familyName: 'Pulido',
  headline: 'Senior Full Stack Developer',
  tagline: 'I build web and mobile software, from the backend to the screen.',
  about: [
    "I started building software in 2014. These days, I'm a senior staff software engineer at Daring Bit Assembly, working across backend, frontend and infrastructure.",
    'I live in Lima, Peru, and work remote on US Eastern and Italian hours. On the side I build two products of my own. Nebulith is a game engine and map editor, and Sillabo is Italian lessons with an AI tutor that explains in Spanish.',
  ],
  employer: 'Daring Bit Assembly, Inc',
  email: 'alexanderpulido81@gmail.com',
  contactLine: "I'm always happy to hear new ideas and proposals.",
}

export const profiles = {
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alexander-pulido-1aa24b134/' },
  github: { label: 'GitHub', url: 'https://github.com/v1siond' },
  cv: { label: 'CV', url: CV_PATHS[defaultLocale] },
} satisfies Record<string, Link>

export const headings = {
  work: 'Projects',
  experience: 'Experience',
  openSource: 'Open source',
  lessons: 'Lessons',
  contact: 'Contact',
  interactive: 'Interactive version',
}

// The section that points at the worlds, last on the page. The count is the worlds registry's, so it follows a
// world added or taken out.
export const interactive = {
  link: { label: 'interactive version of this site', url: INTERACTIVE_PATH } satisfies Link,
  sentence: (): Inline[] => [
    'I also built an ',
    interactive.link,
    `. It shows my CV in ${WORLDS.length} game worlds, and you can switch between them.`,
  ],
}

export const workColumns = ['Years', 'Project', 'Role', 'Stack', 'Links']

export const work: Project[] = [
  { name: 'Agency Rocket', line: 'Sales and illustration suite for insurance agents.', role: 'I built its core: the policy parsers and the Stripe billing.', years: 'Since 2018', stack: 'Vue, Quasar, GraphQL, Elixir, Phoenix', links: [{ label: 'agencyrocket.com', url: 'https://www.agencyrocket.com' }] },
  { name: 'PMX Affiliate Marketplace', line: 'Affiliate program for Shopify brands that traces every order to its affiliate.', role: 'I built and launched the full stack.', years: 'Since 2022', stack: 'Rails, GraphQL, Next.js, React, TypeScript', links: [{ label: 'get-pmx.com', url: 'https://get-pmx.com' }, { label: 'Shopify App Store', url: 'https://apps.shopify.com/pmx-affiliate-marketing' }] },
  { name: 'InsurAdmin', line: 'Management software for insurance agencies and insurance marketing organizations (IMOs).', role: "I'm its CTO. Clients live in 2 to 4 weeks.", years: 'Since 2024', stack: 'Elixir, Phoenix, LiveView, htmx, PostgreSQL', links: [{ label: 'insuradmin.com', url: 'https://insuradmin.com' }] },
  { name: 'GRCTechMe', line: 'Governance, risk and compliance app.', role: "I'm its CTO. It passed the marketplace review on the first try.", years: 'Since 2024', stack: 'React, Vite, Tailwind, Firebase, Sequelize', links: [{ label: 'grctechme.com', url: 'https://grctechme.com' }, { label: 'Google Cloud Marketplace', url: 'https://console.cloud.google.com/marketplace/product/grctechme-public/grctechme-25' }] },
  { name: 'SecureBancard', line: 'Payment processing for independent sales organizations and software vendors, on its Pioneer platform.', role: 'I built 80% of the Dual BIN (bank identification number) support alone.', years: '2023 to 2024', stack: 'Angular, NgRx, Node, Phoenix, LiveView', links: [{ label: 'securebancard.com', url: 'https://www.securebancard.com' }] },
  { name: 'Pearson Channels', line: "Pearson's video learning product.", role: "I co-architected it and moved all of Clutch Prep's data into it. I built its exam prep courses, video lessons and the widgets its pages share.", years: '2022 to 2023', stack: 'AWS, Lambda', links: [{ label: 'pearson.com/channels', url: 'https://www.pearson.com/channels' }] },
  { name: 'Clutch Prep B2B', line: 'A course product for schools. Pearson acquired Clutch Prep.', role: 'I led the B2B system.', years: '2019 to 2022', stack: 'Ruby', links: [{ label: 'The acquisition story', url: 'https://refreshmiami.com/news/clutch-preps-journey-from-startup-to-exit-what-a-run-it-was/' }] },
  { name: 'Nebulith', line: 'My own game engine and map editor.', role: 'I created it and wrote every commit.', years: 'Since 2026', stack: 'Elixir, Phoenix, LiveView, Ecto, React', links: [{ label: 'nebulith-production.up.railway.app', url: 'https://nebulith-production.up.railway.app' }] },
  { name: 'Sillabo', line: 'Italian lessons with an AI tutor that explains in Spanish.', role: 'I created it and wrote every commit.', years: 'Since 2026', stack: 'Elixir, Phoenix, Oban, Next.js, React', links: [{ label: 'sillabo.up.railway.app', url: 'https://sillabo.up.railway.app' }] },
  { name: 'Datepal', line: 'A dating app where couples invite their single friends to events.', role: "I'm its co-product manager and development lead.", years: 'Since 2026', stack: 'Phoenix, Ash, Oban, LiveView, Flutter', links: [{ label: 'datepals.com', url: 'https://datepals.com' }] },
  { name: 'Firestorm', line: 'A web forum written in Elixir and Phoenix.', role: 'I rebuilt it alone in Ash.', years: 'Since 2026', stack: 'Ash, AshPostgres, AshGraphql, Phoenix, LiveView', links: [{ label: 'firestormforum.org', url: 'http://firestormforum.org' }] },
  { name: 'BCharitable', line: 'Donor-advised funds and grants.', role: 'I contributed to its Rails app.', years: '2021 and 2026', stack: 'Rails, Stripe, Tailwind', links: [{ label: 'bcharitable.org', url: 'https://bcharitable.org' }] },
  { name: 'Truth Social', line: 'A social network. Early backend architecture and features, while the company was hiring its team.', role: 'I was a backend engineer for 2 to 3 months.', years: '2021', stack: 'Rails', links: [] },
]

export const experience: Role[] = [
  { years: 'Since 2023', title: 'Senior Staff Software Engineer, Daring Bit Assembly, Inc (DBA)' },
  { years: '2022 to 2023', title: 'Senior Full Stack Engineer, Pearson' },
  { years: '2019 to 2022', title: 'Full Stack Engineer, Clutch Prep' },
  { years: '2019 to 2020', title: 'Senior Full Stack Developer, SmoothTerminal' },
  { years: '2016 to 2019', title: 'Senior Full Stack Developer, DailyDrip' },
  { years: '2016 to 2017', title: 'Full Stack Developer, SolutionRus' },
  { years: '2014 to 2015', title: 'Head of Technical Service, Altomi' },
  { years: '2014 to 2015', title: 'Instructor, Fundacite Falcón' },
  { years: '2014', title: 'Junior Programmer, DeCompra Colombia' },
  { years: '2008 to 2014', title: 'Systems engineering degree, UNEFA' },
]

export const openSource: Inline[][] = [
  ['I built ', { label: 'Live Review', url: 'https://github.com/v1siond/live-review' }, ', a panel that shows every coding agent session running on your machine. Inside a session it lists each agent, the files each one changed and a diff for each file.'],
]

export const lessonsLine = 'I wrote these lessons by hand for DailyDrip and first posted them there between November 2017 and July 2018.'

// The words around each lesson, kept as the lessons blog had them; the lessons' own words are in content/lessons.
export const lessonsChrome = {
  allLessons: 'All lessons',
  noAi: 'NO AI',
  previous: 'Previous',
  next: 'Next',
  originallyPosted: (site: string, month: string) => `Originally posted on ${site} in ${month}.`,
  video: (byAI: boolean) => (byAI ? "This video was made with AI from the lesson's code." : 'The original lesson video.'),
}

// The /blog index, which lists the posts written on this site, then the lessons. The posts heading is the CV
// labels' own (labels.sections.posts), the one /blog showed before.
export const blogIndex = {
  title: 'Blog',
  description: (lessonCount: number) => `Posts about what I build, and the ${lessonCount} front end lessons I wrote by hand for DailyDrip.`,
}

export const contactLinks: Link[] = [
  { label: person.email, url: `mailto:${person.email}` },
  profiles.linkedin,
  profiles.github,
  profiles.cv,
]

export const contactClosing: Inline[] = [{ label: 'Email me', url: `mailto:${person.email}` }, ' or find me on ', profiles.linkedin, '.']

// The title and description search and AI readers see for the home page.
export const homeMeta = {
  title: `${person.name}, ${person.headline}`,
  description:
    'Alexander Pulido is a senior full stack developer who builds web and mobile software in Elixir, Phoenix, Rails, React, Vue and Next.js.',
}
