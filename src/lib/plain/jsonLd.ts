import { BLOG_PATH } from '@/lib/blog/links'
import { absoluteUrl } from '@/lib/seo'
import { blogIndex, person, profiles, work } from './content'
import { lessonPath, lessons, type Lesson } from './lessons'

// The plain pages' structured data, written into their script tags with jsonLdHtml (src/lib/seo.ts).

const personId = () => `${absoluteUrl('/')}#person`

/** The home page: the person, the site, the profile page and the work as an ordered list. */
export const homeJsonLd = () => {
  const home = absoluteUrl('/')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId(),
        name: person.name,
        givenName: person.givenName,
        familyName: person.familyName,
        jobTitle: person.headline,
        description: person.tagline,
        email: `mailto:${person.email}`,
        url: home,
        sameAs: [profiles.linkedin.url, profiles.github.url],
        worksFor: { '@type': 'Organization', name: person.employer },
        knowsAbout: [...new Set(work.flatMap((project) => project.stack.split(', ')))],
      },
      { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: person.name, inLanguage: 'en', publisher: { '@id': personId() } },
      { '@type': 'ProfilePage', '@id': `${home}#profile`, url: home, mainEntity: { '@id': personId() }, isPartOf: { '@id': `${home}#website` }, hasPart: { '@id': `${home}#work` } },
      {
        '@type': 'ItemList',
        '@id': `${home}#work`,
        name: 'Projects',
        itemListElement: work.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@type': 'CreativeWork', name: project.name, description: `${project.line} ${project.role}`, ...(project.links[0] ? { url: project.links[0].url } : {}), creator: { '@id': personId() } },
        })),
      },
    ],
  }
}

const author = () => ({ '@type': 'Person', '@id': personId(), name: person.name, url: absoluteUrl('/') })

const postingOf = (lesson: Lesson) => ({
  '@type': 'BlogPosting',
  '@id': `${absoluteUrl(lessonPath(lesson.slug))}#lesson`,
  headline: lesson.title,
  description: lesson.teaser,
  url: absoluteUrl(lessonPath(lesson.slug)),
  datePublished: lesson.originalDate,
  inLanguage: 'en',
  author: author(),
  ...(lesson.cover ? { image: absoluteUrl(lesson.cover) } : {}),
  ...(lesson.video ? { video: { '@type': 'VideoObject', name: lesson.title, description: lesson.teaser, contentUrl: absoluteUrl(lesson.video), uploadDate: lesson.originalDate } } : {}),
})

/** The /blog index: a Blog with every lesson as a BlogPosting, in publishing order. The posts carry their own
 *  BlogPosting on their pages. */
export const blogJsonLd = () => {
  const all = lessons()
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${absoluteUrl(BLOG_PATH)}#blog`,
    name: blogIndex.title,
    description: blogIndex.description(all.length),
    url: absoluteUrl(BLOG_PATH),
    author: author(),
    blogPost: all.map(postingOf),
  }
}

/** One lesson: a BlogPosting that is part of the /blog Blog. */
export const lessonJsonLd = (lesson: Lesson) => ({
  '@context': 'https://schema.org',
  ...postingOf(lesson),
  isPartOf: { '@id': `${absoluteUrl(BLOG_PATH)}#blog` },
})
