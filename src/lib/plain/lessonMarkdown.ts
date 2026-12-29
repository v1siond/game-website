import { BLOG_PATH, postPath } from '@/lib/blog/links'
import { shownDate, type PostSummary } from '@/lib/blog/post'
import { blogIndex, headings, lessonsChrome, lessonsLine } from './content'
import { LIVE_SLOT, formatMonth, lessonPath, lessonSource, lessons, liveResults, type Lesson, type LiveResult } from './lessons'

export const posted = (lesson: Lesson) => lessonsChrome.originallyPosted(lesson.originalSite, formatMonth(lesson.originalDate))

// A step's live result as markdown: the address of the running result, its note, and each file with its code.
const liveMarkdown = (result: LiveResult) =>
  [
    `Live result: [${result.src}](${result.src})`,
    ...(result.note ? [result.note] : []),
    ...result.files.map((file) => `${file.name}\n\n\`\`\`${file.lang}\n${file.code}\n\`\`\``),
  ].join('\n\n')

const neighbour = (label: string, lesson: Lesson | undefined) => (lesson ? [`[${label}: ${lesson.title}](${lessonPath(lesson.slug)})`] : [])

// A lesson as markdown for AI readers: the lines its page shows above the lesson, then the lesson's own text word
// for word, with each live result written out where the page runs it.
export const lessonMarkdown = (slug: string): string => {
  const all = lessons()
  const index = all.findIndex((lesson) => lesson.slug === slug)
  const lesson = all[index]
  const results = liveResults(slug)
  const text = lessonSource(slug).replace(LIVE_SLOT, (_slot, id: string) => (results[id] ? liveMarkdown(results[id]) : ''))
  return (
    [
      `# ${lesson.title}`,
      `[${lessonsChrome.allLessons}](${BLOG_PATH})`,
      lessonsChrome.noAi,
      posted(lesson),
      ...(lesson.video ? [`[${lessonsChrome.video(lesson.videoByAI)}](${lesson.video})`] : []),
      text.trim(),
      ...neighbour(lessonsChrome.previous, all[index - 1]),
      ...neighbour(lessonsChrome.next, all[index + 1]),
    ].join('\n\n') + '\n'
  )
}

// The posts part of the blog, newest first, or nothing when the build lists no post (every post a draft).
const postPart = (posts: readonly PostSummary[], postsHeading: string): string[] => {
  if (posts.length === 0) return []
  return [`## ${postsHeading}`, posts.map((post) => `- [${post.title}](${postPath(post.slug)})\n  ${post.description}\n  ${shownDate(post.date)}`).join('\n')]
}

// The /blog index as markdown, in the page's order: the posts, then the lessons in publishing order.
export const blogIndexMarkdown = (posts: readonly PostSummary[], postsHeading: string): string =>
  [
    `# ${blogIndex.title}`,
    ...postPart(posts, postsHeading),
    `## ${headings.lessons}`,
    lessonsLine,
    lessonsChrome.noAi,
    lessons().map((lesson, position) => `${position + 1}. [${lesson.title}](${lessonPath(lesson.slug)})\n   ${lesson.teaser}\n   ${posted(lesson)}`).join('\n'),
  ].join('\n\n') + '\n'
