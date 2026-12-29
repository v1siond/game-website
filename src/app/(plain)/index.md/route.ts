import { homeMarkdown } from '@/lib/plain/markdown'

export const dynamic = 'force-static'

// /index.md: the home page as markdown for AI readers, the text/markdown alternate the page's head names.
export const GET = (): Response => new Response(homeMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
