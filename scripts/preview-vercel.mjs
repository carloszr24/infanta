// Sirve dist/ aplicando vercel.json (cabeceras, CSP, reescrituras y 404 real) para probarlo en local.
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname } from 'node:path'

const root = new URL('../dist/', import.meta.url)
const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  for (const rule of config.headers ?? []) {
    if (new RegExp(`^${rule.source}$`).test(pathname)) for (const h of rule.headers) res.setHeader(h.key, h.value)
  }
  if (pathname === '/api/reservar') {
    const handler = (await import('../api/reservar.ts'))[req.method]
    if (!handler) return res.writeHead(405).end()
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const response = await handler(new Request(`http://localhost${pathname}`, {
      method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined,
    }))
    res.writeHead(response.status, Object.fromEntries(response.headers))
    return res.end(Buffer.from(await response.arrayBuffer()))
  }
  let file = config.rewrites?.find((r) => r.source === pathname)?.destination ?? (pathname === '/' ? '/index.html' : pathname)
  let status = 200
  let body
  try {
    body = await readFile(new URL(`.${file}`, root))
  } catch {
    file = '/404.html'
    status = 404
    body = await readFile(new URL(`.${file}`, root))
  }
  res.writeHead(status, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
  res.end(body)
}).listen(Number(process.env.PORT) || 4321, '127.0.0.1')
