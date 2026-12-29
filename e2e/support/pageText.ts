// Reads a page's server HTML the way a reader sees it: the text nodes and the links of its <main>, and that text as
// one string. Scripts (the JSON-LD and Next's flight data) say nothing a reader sees, so they are left out, and so
// are the comments React writes between two pieces of text in one element.
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export const decode = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? whole
    return String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10))
  })

export const squash = (text: string): string => text.replace(/\s+/g, ' ').trim()

export type PageText = { nodes: string[]; hrefs: string[]; text: string }

export function readMain(html: string): PageText {
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? ''
  const body = main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '')
  const nodes = [...body.matchAll(/>([^<]+)</g)].map(([, text]) => squash(decode(text))).filter((text) => text && !/^[,.:]$/.test(text))
  const hrefs = [...body.matchAll(/href="([^"#][^"]*)"/g)].map(([, url]) => decode(url))
  return { nodes, hrefs, text: squash(decode(body.replace(/<[^>]+>/g, ' '))) }
}

export const markdownLinks = (markdown: string): string[] => [...markdown.matchAll(/\]\(([^)\s]+)\)/g)].map(([, url]) => url)

// What a markdown copy says once its marks are taken off: links become their labels, table pipes and list markers go.
export const markdownPieces = (markdown: string): string[] =>
  markdown
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\n|\|| \[|\[|\]|: (?=[A-Z])/)
    .map((piece) => piece.replace(/^(#+|-|\d+\.)\s+/, '').replace(/^,\s*|[,.]$/g, '').trim())
    .filter((piece) => piece && !/^[-\s|]+$/.test(piece) && !/^\d+$/.test(piece))
