import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LessonView } from '@/components/plain/LessonView'
import { getAllCVData } from '@/lib/cv-data'
import { renderLesson } from '@/lib/plain/lessonHtml'
import { lessonJsonLd } from '@/lib/plain/jsonLd'
import { lessonPath, lessons } from '@/lib/plain/lessons'
import { pageAt, shareImage } from '@/lib/plain/pages'
import { SITE_URL, jsonLdHtml } from '@/lib/seo'

type Params = { params: Promise<{ slug: string }> }

// Built here and served at /blog/<slug> (src/lib/plain/lessonRoutes.ts), every lesson at build time.
export const generateStaticParams = () => lessons().map((lesson) => ({ slug: lesson.slug }))

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const lesson = lessons().find((entry) => entry.slug === slug)
  if (!lesson) return {}
  const { fullName } = await getAllCVData('en')
  const page = pageAt(lessonPath(slug), fullName)
  const images = [lesson.cover ? { url: lesson.cover, alt: lesson.title } : shareImage(lesson.title)]
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path, types: { 'text/markdown': page.markdownPath } },
    openGraph: {
      type: 'article',
      url: page.path,
      siteName: fullName,
      title: page.title,
      description: page.description,
      publishedTime: lesson.originalDate,
      authors: [SITE_URL],
      locale: 'en_US',
      images,
    },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images },
  }
}

export default async function LessonPage({ params }: Params) {
  const [rendered, cv] = await Promise.all([renderLesson((await params).slug), getAllCVData('en')])
  if (!rendered) notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(lessonJsonLd(rendered.lesson, cv.fullName)) }} />
      <LessonView {...rendered} />
    </>
  )
}
