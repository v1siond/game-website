import type { RenderedLesson } from '@/lib/plain/lessonHtml'
import { BLOG_PATH } from '@/lib/blog/links'
import { lessonsChrome } from '@/lib/plain/content'
import { posted } from '@/lib/plain/lessonMarkdown'
import { lessonPath } from '@/lib/plain/lessons'

// One lesson page: the way back to the list, the title, the NO AI line and the original date above the lesson,
// its video, its text with the live results, and the lessons before and after it.
export function LessonView({ lesson, html, previous, next }: RenderedLesson) {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-6 pb-16 pt-10">
      <a href={BLOG_PATH} className="inline-block py-2.5 font-mono">
        {lessonsChrome.allLessons}
      </a>
      <h1 className="mt-4 text-[30px] font-bold leading-tight">{lesson.title}</h1>
      <p className="no-ai mt-6">{lessonsChrome.noAi}</p>
      <p className="mt-2 text-muted">{posted(lesson)}</p>
      {lesson.video && (
        <figure className="mt-8">
          <video controls preload="metadata" poster={lesson.cover ?? undefined} className="w-full rounded-lg">
            <source src={lesson.video} type="video/mp4" />
          </video>
          <figcaption className="mt-2 text-muted">{lessonsChrome.video(lesson.videoByAI)}</figcaption>
        </figure>
      )}
      {/* The HTML renderLesson built at build time from his lesson in content/lessons. */}
      <article className="lesson-body mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      <nav aria-label="More lessons" className="mt-16 flex justify-between gap-6 border-t border-line pt-6">
        {previous ? <a href={lessonPath(previous.slug)} className="py-2.5">{lessonsChrome.previous}: {previous.title}</a> : <span />}
        {next ? <a href={lessonPath(next.slug)} className="py-2.5 text-right">{lessonsChrome.next}: {next.title}</a> : <span />}
      </nav>
    </main>
  )
}
