import { homeMarkdown } from '@/lib/plain/markdown'
import { WORLDS } from '@/lib/worlds/registry'

// /index.md is the home page for AI readers: the same sections in the same order, from the same content.
describe('homeMarkdown', () => {
  const text = homeMarkdown()
  const headings = text.split('\n').filter((line) => /^#{1,2} /.test(line))

  it('opens with the name and headline as the one h1, then the sections in the page order', () => {
    expect(headings).toEqual([
      '# Alexander Pulido, Senior Full Stack Developer',
      '## Projects',
      '## Experience',
      '## Open source',
      '## Lessons',
      '## Contact',
      '## Interactive version',
    ])
  })

  it('ends on the interactive section, which links the worlds on this site and counts them', () => {
    const section = text.slice(text.indexOf('## Interactive version'))
    expect(section).toContain('[interactive version of this site](/interactive)')
    expect(section).toContain(`${WORLDS.length} game worlds`)
    expect(text).not.toContain('Interactive site with 17 game worlds')
  })

  it('links the CV on this site and every lesson under /blog', () => {
    expect(text).toContain('[CV](/cv)')
    expect(text).toContain('[Build a 2D Animation Using Only CSS](/blog/build-a-2d-animation-using-only-css)')
  })
})
