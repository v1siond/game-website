import { Marked } from 'marked'
import { createHighlighter, type Highlighter } from 'shiki'
import { LIVE_SLOT, lessonSource, lessons, liveResults, type LiveResult } from './lessons'

// A lesson's markdown to HTML, at build time. The posts' renderer (src/lib/blog/markdown.ts) leaves raw HTML out,
// and the lessons carry their own markup and the live result slots, so they keep the renderer they were written
// against. Lessons are his own text from the repo, never a visitor's.

// The code theme: its comments and tokens keep 7 to 1 against its own background, in both site themes.
export const CODE_THEME = 'github-dark-high-contrast'
const LANGS = ['html', 'css', 'scss', 'javascript', 'bash', 'xml']
let highlighter: Promise<Highlighter> | null = null
const getHighlighter = () => (highlighter ??= createHighlighter({ themes: [CODE_THEME], langs: LANGS }))

const languageOf = (lang: string | undefined) => (LANGS.includes(lang ?? '') ? (lang as string) : 'text')

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// A lesson step's result runs live in a sandboxed frame, isolated from the site's styles, with the files he wrote
// for that step underneath, the way a pen shows them. Each result has its own size, so the frame carries it as CSS
// variables that plain.css reads.
const liveFigure = (shiki: Highlighter, result: LiveResult) => {
  const frameStyle = `--frame-height:${result.height}px${result.width ? `;--frame-width:${result.width}px` : ''}`
  const files = result.files
    .map((file) => `<details class="live-file"><summary>${escapeHtml(file.name)}</summary>${shiki.codeToHtml(file.code, { lang: languageOf(file.lang), theme: CODE_THEME })}</details>`)
    .join('')
  const note = result.note ? `<p class="live-note">${escapeHtml(result.note)}</p>` : ''
  return `<figure class="live-result"><iframe src="${result.src}" title="${escapeHtml(result.src)}" loading="lazy" sandbox style="${frameStyle}"></iframe>${note}<div class="live-files">${files}</div></figure>`
}

async function renderMarkdown(markdown: string) {
  const shiki = await getHighlighter()
  const marked = new Marked({
    gfm: true,
    renderer: { code: ({ text, lang }) => shiki.codeToHtml(text, { lang: languageOf(lang), theme: CODE_THEME }) },
  })
  return marked.parse(markdown)
}

/** A lesson as its page shows it: the lesson, its text as HTML with the live results in place, and its
 *  neighbours in publishing order; null for a slug that is no lesson. */
export async function renderLesson(slug: string) {
  const all = lessons()
  const index = all.findIndex((lesson) => lesson.slug === slug)
  if (index === -1) return null
  const shiki = await getHighlighter()
  const results = liveResults(slug)
  const html = (await renderMarkdown(lessonSource(slug))).replace(LIVE_SLOT, (_slot, id: string) => (results[id] ? liveFigure(shiki, results[id]) : ''))
  return { lesson: all[index], html, previous: all[index - 1] ?? null, next: all[index + 1] ?? null }
}

export type RenderedLesson = NonNullable<Awaited<ReturnType<typeof renderLesson>>>
