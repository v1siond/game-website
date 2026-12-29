import { INTERACTIVE_PATH } from '@/lib/worlds/worldLinks'

// The CV is reached from the home page and from the worlds. The page the visitor came from keeps its path under
// this session key (RememberReturn), and the CV's way back reads it.
export const SITE_RETURN_KEY = 'site-return'

const HOME_PATH = '/'

/** Where the CV's way back goes: the worlds when the visit came from them, the home page for anything else. */
export const returnPathOf = (stored: string | null): string => (stored === INTERACTIVE_PATH ? INTERACTIVE_PATH : HOME_PATH)
