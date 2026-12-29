import { INTERACTIVE_PATH, worldLinkRedirects } from '@/lib/worlds/worldLinks'

// Before the plain page took the home address, a link to / named a world with ?capture=<id> and a profession
// with ?profession=<id>. Those links now go on to the worlds, the query kept (Next passes it through).
describe('worldLinkRedirects', () => {
  const redirects = worldLinkRedirects()
  const forParam = (key: string) => redirects.find((rule) => rule.has.some((condition) => condition.key === key))

  it('sends / with a world named in ?capture= to the interactive worlds', () => {
    expect(forParam('capture')).toEqual({ source: '/', has: [{ type: 'query', key: 'capture' }], destination: INTERACTIVE_PATH, permanent: false })
  })

  it('sends / with a profession named in ?profession= to the interactive worlds', () => {
    expect(forParam('profession')).toEqual({ source: '/', has: [{ type: 'query', key: 'profession' }], destination: INTERACTIVE_PATH, permanent: false })
  })

  it('moves nothing else: a plain / stays on the home page', () => {
    expect(redirects).toHaveLength(2)
    expect(INTERACTIVE_PATH).toBe('/interactive')
  })
})
