import { returnPathOf } from '@/lib/siteReturn'

// The CV's way back goes to the page the visitor opened it from: the worlds when they came from there, the home
// page otherwise.
describe('returnPathOf', () => {
  it('goes back to the interactive worlds when the visit came from them', () => {
    expect(returnPathOf('/interactive')).toBe('/interactive')
  })

  it('goes to the home page with nothing stored, or with anything else stored', () => {
    expect(returnPathOf(null)).toBe('/')
    expect(returnPathOf('/')).toBe('/')
    expect(returnPathOf('https://elsewhere.example')).toBe('/')
  })
})
