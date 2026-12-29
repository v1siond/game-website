import { lessonMarkdown } from '@/lib/plain/lessonMarkdown'
import { lessons } from '@/lib/plain/lessons'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => lessons().map((lesson) => ({ slug: lesson.slug }))

// One lesson as markdown, served at /blog/<slug>/index.md (src/lib/plain/lessonRoutes.ts), the text/markdown
// alternate its page names.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { slug } = await params
  return new Response(lessonMarkdown(slug), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
