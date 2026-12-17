import { readFile, stat } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { allowRequest } from '../maintenance/access.mjs'

// Run from the project root. Never mount this directory as a public file server.
const root = join(process.cwd(), 'private-site')
const types = {
  css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp',
  png: 'image/png', jpg: 'image/jpeg', woff: 'font/woff', woff2: 'font/woff2', mp4: 'video/mp4',
}
let page
const gatePage = () => page ??= readFileSync(join(root, 'maintenance.html'), 'utf8')

// Mobile players probe the first bytes before seeking. HTTP byte offsets are inclusive.
function videoRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(value)
  if (!match || (!match[1] && !match[2])) return null
  const [, first, last] = match
  const start = first ? Number(first) : Math.max(0, size - Number(last))
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1
  return start <= end ? { start, end } : null
}

export default async function handler(req, res) {
  try {
    if (!await allowRequest(req, res, process.env.TKO_GATE_CONFIG, gatePage)) return
    const url = new URL(req.url, 'http://localhost')
    // Vercel rewrites pass the asset name on the query. The local server keeps the path.
    const asset = url.pathname.startsWith('/assets/') ? url.pathname.slice(8)
      : url.pathname === '/api/gate' ? url.searchParams.get('asset') : null
    let file = 'index.html'
    let mime = 'text/html; charset=utf-8'
    if (asset !== null) {
      const ext = /^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.([a-z0-9]+)$/.exec(asset)?.[1]
      if (!ext || !Object.hasOwn(types, ext)) return res.writeHead(404).end()
      file = 'assets/' + asset
      mime = types[ext]
    } else if (!['/', '/index.html', '/api/gate'].includes(url.pathname)) {
      return res.writeHead(404).end()
    }
    const path = join(root, file)
    const video = mime === 'video/mp4'
    if (req.method === 'HEAD') {
      const { size } = await stat(path)
      if (video) res.setHeader('Accept-Ranges', 'bytes')
      return res.writeHead(200, { 'Content-Type': mime, 'Content-Length': size }).end()
    }
    const data = await readFile(path)
    if (video) {
      res.setHeader('Accept-Ranges', 'bytes')
      const range = req.headers.range
      if (range && /^bytes=/i.test(range) && !req.headers['if-range']) {
        const part = videoRange(range, data.length)
        if (!part) {
          return res.writeHead(416, {
            'Content-Range': `bytes */${data.length}`, 'Content-Length': 0,
          }).end()
        }
        const { start, end } = part
        res.writeHead(206, {
          'Content-Type': mime, 'Content-Length': end - start + 1,
          'Content-Range': `bytes ${start}-${end}/${data.length}`,
        })
        return res.end(data.subarray(start, end + 1))
      }
    }
    res.writeHead(200, { 'Content-Type': mime, 'Content-Length': data.length })
    res.end(data)
  } catch (error) {
    if (!res.headersSent) res.writeHead(error.code === 'ENOENT' ? 404 : 500)
    res.end()
  }
}
