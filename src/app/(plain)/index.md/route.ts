import { worldCV } from '@/lib/cv/content'
import { yearOf } from '@/lib/cv/cvView'
import { getAllCVData } from '@/lib/cv-data'
import { homeMarkdown } from '@/lib/plain/home'

export const dynamic = 'force-static'

// /index.md: the home page as markdown for AI readers, from the same model as the page, the text/markdown
// alternate the page's head names.
export async function GET(): Promise<Response> {
  const markdown = homeMarkdown(worldCV(await getAllCVData('en')), yearOf(new Date()))
  return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
