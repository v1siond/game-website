import { INTERACTIVE_PATH, WORLD_LINK_SCRIPT } from '@/lib/worlds/worldLinks'

// Before the plain page took the home address, a link to / named a world with ?capture=<id> and a profession
// with ?profession=<id>. Netlify serves / from its cache whatever the query is, so no server rule sees those
// links: the home page's inline script hands them on to the worlds, query and hash kept.

type FakeLocation = { search: string; hash: string; replace: jest.Mock }

const run = (search: string, hash = ''): FakeLocation => {
  const location: FakeLocation = { search, hash, replace: jest.fn() }
  new Function('location', WORLD_LINK_SCRIPT)(location)
  return location
}

describe('WORLD_LINK_SCRIPT', () => {
  it('sends / with a world named in ?capture= to the interactive worlds, query kept', () => {
    expect(run('?capture=dark-fantasy').replace).toHaveBeenCalledWith('/interactive?capture=dark-fantasy')
  })

  it('sends / with a profession named in ?profession= to the interactive worlds, query and hash kept', () => {
    expect(run('?profession=fighter', '#work').replace).toHaveBeenCalledWith('/interactive?profession=fighter#work')
  })

  it('leaves a plain / and any other query on the home page', () => {
    expect(run('').replace).not.toHaveBeenCalled()
    expect(run('?utm_source=linkedin').replace).not.toHaveBeenCalled()
    expect(run('?capture=dark-fantasy').replace).toHaveBeenCalledTimes(1)
  })

  it('names the worlds by their address', () => {
    expect(INTERACTIVE_PATH).toBe('/interactive')
  })
})
