import { postPath } from '@/lib/blog/links'
import { shownDate, type PostSummary } from '@/lib/blog/post'
import { blogIndex, headings, lessonsChrome, lessonsLine } from '@/lib/plain/content'
import { posted } from '@/lib/plain/lessonMarkdown'
import { lessonPath, lessons } from '@/lib/plain/lessons'

const h2 = 'mt-10 font-mono text-lg font-semibold'

// The posts the build lists, newest first; a build with no post (every post a draft) shows no posts part.
function Posts({ posts, heading }: Readonly<{ posts: readonly PostSummary[]; heading: string }>) {
  if (posts.length === 0) return null
  return (
    <section aria-labelledby="posts">
      <h2 id="posts" className={h2}>
        {heading}
      </h2>
      <ul className="mt-4 space-y-5">
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={postPath(post.slug)} className="text-lg font-semibold">
              {post.title}
            </a>
            <p>{post.description}</p>
            <p className="text-muted">
              <time dateTime={post.date}>{shownDate(post.date)}</time>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// The blog: the posts written on this site, then the lessons with their intro, the NO AI line and
// each one's teaser and date, in publishing order.
export function BlogIndexView({ posts, postsHeading }: Readonly<{ posts: readonly PostSummary[]; postsHeading: string }>) {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-6 pb-16 pt-10">
      <h1 className="text-[30px] font-bold leading-tight">{blogIndex.title}</h1>
      <Posts posts={posts} heading={postsHeading} />
      <section aria-labelledby="lessons">
        <h2 id="lessons" className={h2}>
          {headings.lessons}
        </h2>
        <p className="mt-3">{lessonsLine}</p>
        <p className="no-ai mt-6">{lessonsChrome.noAi}</p>
        <ol className="mt-8 space-y-5">
          {lessons().map((lesson) => (
            <li key={lesson.slug}>
              <a href={lessonPath(lesson.slug)} className="text-lg font-semibold">
                {lesson.title}
              </a>
              <p>{lesson.teaser}</p>
              <p className="text-muted">{posted(lesson)}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
