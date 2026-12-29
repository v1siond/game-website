import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { BLOG_PATH } from '@/lib/blog/links'

// The 18 lessons he wrote by hand for DailyDrip. Their words live in content/lessons and are never edited here:
// posts.json holds each lesson's title, teaser, original date and video, <slug>.md its text, and <slug>.live.json
// the live result of each step. Their videos and step files are under public/blog/<slug>/.
export type Lesson = {
  slug: string
  title: string
  originalSite: string
  originalDate: string
  teaser: string
  video: string | null
  videoByAI: boolean
  cover: string | null
}

export type ResultFile = { name: string; lang: string; code: string }
export type LiveResult = { src: string; height: number; width?: number; note: string | null; files: ResultFile[] }

const CONTENT = join(process.cwd(), 'content', 'lessons')
const read = (file: string) => readFileSync(join(CONTENT, file), 'utf8')

export const BLOG_MARKDOWN_PATH = `${BLOG_PATH}/index.md`
export const lessonPath = (slug: string) => `${BLOG_PATH}/${slug}`
export const lessonMarkdownPath = (slug: string) => `${BLOG_PATH}/${slug}/index.md`

// The placeholder a lesson's text carries where a step's live result goes.
export const LIVE_SLOT = /<div data-live="(\d+)"><\/div>/g

export const lessons = (): Lesson[] => JSON.parse(read('posts.json'))

export const lessonSource = (slug: string): string => read(`${slug}.md`)

// A lesson with no step that changes the page has no live file, and then it has no results.
export const liveResults = (slug: string): Record<string, LiveResult> => {
  const file = `${slug}.live.json`
  if (!existsSync(join(CONTENT, file))) return {}
  return JSON.parse(read(file))
}

export const formatMonth = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export const lessonLinks = () => lessons().map((lesson) => ({ label: lesson.title, url: lessonPath(lesson.slug) }))
