import { WORLDS } from '@/lib/worlds/registry'
import { INTERACTIVE_PATH } from '@/lib/worlds/worldLinks'

// The few words of the plain pages that the CV content doesn't hold: the lessons' frame and the section that points
// at the worlds. Everything else on the home page comes from content/cv through src/lib/plain/home.ts.

export type Link = { label: string; url: string }

// A sentence made of plain text and links, written out the same way by the page and the markdown copy.
export type Inline = string | Link

export const headings = {
  lessons: 'Lessons',
  interactive: 'Interactive version',
}

// The section that points at the worlds, last on the home page. The count is the worlds registry's, so it follows
// a world added or taken out.
export const interactive = {
  link: { label: 'interactive version of this site', url: INTERACTIVE_PATH } satisfies Link,
  sentence: (): Inline[] => [
    'I also built an ',
    interactive.link,
    `. It shows my CV in ${WORLDS.length} game worlds, and you can switch between them.`,
  ],
}

export const lessonsLine = 'I wrote these lessons by hand for DailyDrip and first posted them there between November 2017 and July 2018.'

// The words around each lesson, kept as the lessons blog had them; the lessons' own words are in content/lessons.
export const lessonsChrome = {
  allLessons: 'All lessons',
  noAi: 'NO AI',
  previous: 'Previous',
  next: 'Next',
  originallyPosted: (site: string, month: string) => `Originally posted on ${site} in ${month}.`,
  video: 'Lesson video',
}

// The /blog index, which lists the posts written on this site, then the lessons. The posts heading is the CV
// labels' own (labels.sections.posts), the one /blog showed before.
export const blogIndex = {
  title: 'Blog',
  description: (lessonCount: number) => `Posts about what I build, and the ${lessonCount} front end lessons I wrote by hand for DailyDrip.`,
}
