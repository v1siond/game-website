import { blogIndexMarkdown, lessonMarkdown } from '@/lib/plain/lessonMarkdown'
import { LIVE_SLOT, lessonSource, lessons } from '@/lib/plain/lessons'

const post = { slug: 'a-post', title: 'A post', date: '2026-10-26', description: 'About a post.', draft: false }

// Each lesson's markdown copy carries the lesson's own words unchanged; only the live result slots become text.
describe('lessonMarkdown', () => {
  it('serves the 18 lessons', () => {
    expect(lessons()).toHaveLength(18)
  })

  it.each(lessons().map((lesson) => lesson.slug))('%s carries every part of its source unchanged', (slug) => {
    const copy = lessonMarkdown(slug)
    for (const part of lessonSource(slug).split(LIVE_SLOT).filter((_, index) => index % 2 === 0)) {
      expect(copy).toContain(part.trim())
    }
  })
})

describe('blogIndexMarkdown', () => {
  const text = blogIndexMarkdown([post], 'Posts')

  it('lists the posts, then every lesson, each by its /blog address', () => {
    expect(text.indexOf('## Posts')).toBeGreaterThan(0)
    expect(text.indexOf('## Posts')).toBeLessThan(text.indexOf('## Lessons'))
    expect(text).toContain('[A post](/blog/a-post)')
    for (const lesson of lessons()) expect(text).toContain(`[${lesson.title}](/blog/${lesson.slug})`)
  })

  it('has no posts part when the build lists no post, and still lists every lesson', () => {
    const empty = blogIndexMarkdown([], 'Posts')
    expect(empty).not.toContain('## Posts')
    expect(empty).toContain('# Blog\n\n## Lessons')
    expect(empty).toContain('/blog/build-a-2d-animation-using-only-css')
  })
})
