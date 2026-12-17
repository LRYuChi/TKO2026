import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { parseConfig } from './key.mjs'

const lifetime = 8 * 60 * 60
const sign = (text, key) => createHmac('sha256', key).update(text).digest('hex')
const cookieName = 'tko_maintenance'
const attempts = new Map()
let verifying = 0

function validSession(req, key) {
  const token = req.headers.cookie?.split(';').map(s => s.trim())
    .find(s => s.startsWith(cookieName + '='))?.slice(cookieName.length + 1)
  const match = /^(\d{10})\.([a-f0-9]{32})\.([a-f0-9]{64})$/.exec(token || '')
  if (!match || Number(match[1]) <= Date.now() / 1000) return false
  const expected = sign(match[1] + '.' + match[2], key)
  return timingSafeEqual(Buffer.from(match[3]), Buffer.from(expected))
}

function redirect(req, res, value) {
  // HTTPS in production. Only local HTTP previews may omit Secure.
  const local = /^(?:localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || '')
  const flags = '; Path=/; HttpOnly; SameSite=Lax' + (local && !req.socket.encrypted ? '' : '; Secure')
  res.setHeader('Set-Cookie', cookieName + '=' + value + '; Max-Age=' + (value ? lifetime : 0) + flags)
  res.writeHead(303, { Location: '/' })
  res.end()
}

async function readForm(req) {
  if (req.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded') return null
  if (Number(req.headers['content-length']) > 2048) return null
  // Vercel Functions may already have parsed an urlencoded body.
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body
  const parts = []
  let size = 0
  for await (const part of req) {
    size += part.length
    if (size > 2048) return null
    parts.push(part)
  }
  return Object.fromEntries(new URLSearchParams(Buffer.concat(parts).toString()))
}

// Bound both the retry window and memory used for scrypt in one server instance.
function takeAttempt(ip) {
  const now = Date.now()
  if (verifying >= 2) return false
  const bucket = attempts.get(ip)
  if (!bucket || bucket.end <= now) {
    if (attempts.size >= 2048) attempts.delete(attempts.keys().next().value)
    attempts.set(ip, { count: 1, end: now + 60000 })
  } else if (++bucket.count > 8) return false
  return true
}

const messages = {
  401: ['密碼不正確，請再試一次。', 'Incorrect password. Please try again.'],
  429: ['請稍候一分鐘，再試一次。', 'Please wait a minute and try again.'],
  503: ['預覽暫未開放。', 'Preview is currently unavailable.'],
}

// Return true only when the caller may serve private application files.
export async function allowRequest(req, res, config, getPage) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'same-origin')
  res.setHeader('X-Frame-Options', 'DENY')
  const url = new URL(req.url, 'http://localhost')
  const auth = parseConfig(config)
  const post = req.method === 'POST'
  let en = url.searchParams.get('lang') === 'en'

  function show(status) {
    const nonce = randomBytes(16).toString('base64')
    const page = getPage()
      .replaceAll('{{lang}}', en ? 'en' : 'zh-Hant')
      .replaceAll('{{nonce}}', nonce)
      .replaceAll('{{error}}', messages[status]?.[en ? 1 : 0] ?? '')
      .replaceAll('{{invalid}}', status === 401 ? 'true' : 'false')
      .replaceAll('{{disabled}}', !auth ? 'disabled' : '')
    res.setHeader('Content-Security-Policy', "default-src 'none'; img-src data:; style-src 'nonce-" + nonce + "'; script-src 'nonce-" + nonce + "'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'")
    if (status === 429) res.setHeader('Retry-After', '60')
    res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(req.method === 'HEAD' ? undefined : page)
    return false
  }

  if (post && url.pathname === '/api/gate') {
    const origin = req.headers.origin
    if ((origin && !['https://' + req.headers.host, 'http://' + req.headers.host].includes(origin))
      || req.headers['sec-fetch-site'] === 'cross-site') {
      res.writeHead(403).end()
      return false
    }
    const form = await readForm(req)
    if (form?.action === 'logout') {
      redirect(req, res, '')
      return false
    }
    en = form?.lang === 'en'
    if (!auth) return show(503)
    const ip = (process.env.VERCEL && req.headers['x-vercel-forwarded-for']) || req.socket.remoteAddress
    if (!takeAttempt(ip)) return show(429)
    verifying++
    try {
      if (typeof form?.password !== 'string' || !await auth.matches(form.password)) return show(401)
    } finally { verifying-- }
    attempts.delete(ip)
    const value = (Math.floor(Date.now() / 1000) + lifetime) + '.' + randomBytes(16).toString('hex')
    redirect(req, res, value + '.' + sign(value, auth.key))
    return false
  }
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405).end()
    return false
  }
  if (auth && validSession(req, auth.key)) return true
  if (['/', '/index.html', '/api/gate'].includes(url.pathname) && !url.searchParams.has('asset')) {
    return show(auth ? 200 : 503)
  }
  res.writeHead(403).end()
  return false
}
