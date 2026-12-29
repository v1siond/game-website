import { CAPTURE_PARAM } from './capture'
import { PROFESSION_PARAM } from '../cv/professions'

// The interactive worlds moved from / to /interactive when the plain page became the home page. next.config.ts
// reads this module by relative path, so it imports nothing through the @ alias.

type QueryRedirect = { source: string; has: { type: 'query'; key: string }[]; destination: string; permanent: boolean }

/** Where the 17 worlds are served. */
export const INTERACTIVE_PATH = '/interactive'

// An old link to / named its world with ?capture=<id> and its profession with ?profession=<id> (a stored pick is
// not in the address). Each goes on to the worlds with its query, which Next passes through. Temporary, so a
// browser never keeps the move for good.
const WORLD_LINK_PARAMS = [CAPTURE_PARAM, PROFESSION_PARAM]

export const worldLinkRedirects = (): QueryRedirect[] =>
  WORLD_LINK_PARAMS.map((key) => ({ source: '/', has: [{ type: 'query', key }], destination: INTERACTIVE_PATH, permanent: false }))
