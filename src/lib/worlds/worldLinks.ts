import { CAPTURE_PARAM } from './capture'
import { PROFESSION_PARAM } from '../cv/professions'

// The interactive worlds moved from / to /interactive when the plain page became the home page.

/** Where the 17 worlds are served. */
export const INTERACTIVE_PATH = '/interactive'

// An old link to / named its world with ?capture=<id> and its profession with ?profession=<id> (a stored pick is
// not in the address).
const WORLD_LINK_PARAMS = [CAPTURE_PARAM, PROFESSION_PARAM]

/** The home page's inline script that hands such a link on to the worlds, its query and hash kept. It runs in the
 *  browser because Netlify answers / from its cache whatever the query is, so a redirect rule in next.config.ts
 *  never sees the query. replace() keeps the old address out of the history, so Back doesn't bounce. */
export const WORLD_LINK_SCRIPT = `try{var p=new URLSearchParams(location.search);if(${JSON.stringify(WORLD_LINK_PARAMS)}.some(function(k){return p.has(k)}))location.replace(${JSON.stringify(INTERACTIVE_PATH)}+location.search+location.hash)}catch(e){}`
