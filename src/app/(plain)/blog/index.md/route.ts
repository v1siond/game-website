import { blogOptions, listPosts } from '@/lib/blog/posts'
import { getAllCVData } from '@/lib/cv-data'
import { blogIndexMarkdown } from '@/lib/plain/lessonMarkdown'

export const dynamic = 'force-static'

// /blog/index.md: the blog as markdown, the text/markdown alternate its page names.
export async function GET(): Promise<Response> {
  const [cv, posts] = await Promise.all([getAllCVData('en'), listPosts(blogOptions())])
  return new Response(blogIndexMarkdown(posts, cv.labels.sections.posts), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
