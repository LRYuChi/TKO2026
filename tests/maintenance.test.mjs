import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer, request } from 'node:http'
import { randomBytes } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { makeConfig } from '../maintenance/key.mjs'
import gate from '../api/gate.js'

test('the app and its assets require the same valid session', async t => {
  const secret = randomBytes(24).toString('hex')
  const config = await makeConfig(secret)
  const server = createServer(gate)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const port = server.address().port

  function send(path, { cookie, form, origin, method = 'GET', range } = {}) {
    const headers = { host: 'preview.example', 'content-type': 'application/x-www-form-urlencoded' }
    if (cookie) headers.cookie = cookie
    if (origin) headers.origin = origin
    if (range) headers.range = range
    return new Promise((resolve, reject) => {
      const req = request({ host: '127.0.0.1', port, method: form ? 'POST' : method, path, headers }, res => {
        const chunks = []
        res.on('data', chunk => chunks.push(chunk))
        res.on('end', () => {
          const body = Buffer.concat(chunks)
          assert.match(res.headers['cache-control'], /no-store/)
          assert.equal(body.includes(secret) || body.includes(config), false)
          resolve({ body, get text() { return body.toString() }, headers: res.headers,
            status: res.statusCode, cookie: res.headers['set-cookie']?.[0] })
        })
      })
      req.on('error', reject)
      req.end(form && new URLSearchParams(form).toString())
    })
  }

  delete process.env.TKO_GATE_CONFIG
  assert.equal((await send('/')).status, 503)
  assert.equal((await send('/api/gate', { form: { password: secret } })).status, 503)
  process.env.TKO_GATE_CONFIG = config
  const locked = await send('/?view=arena')
  assert.equal(locked.status, 200)
  assert.match(locked.text, /id="password"/)
  assert.doesNotMatch(locked.text, /<script[^>]+src=/)
  const form = { password: secret }
  assert.equal((await send('/api/gate', { form, origin: 'https://other.example' })).status, 403)
  const login = await send('/api/gate', { form, origin: 'https://preview.example' })
  assert.equal(login.status, 303)
  for (const attr of ['Secure', 'HttpOnly', 'SameSite=Lax', 'Max-Age=28800']) assert.ok(login.cookie.includes(attr))
  const cookie = login.cookie.split(';')[0]
  const html = await send('/index.html', { cookie })
  const asset = /src="\.?\/assets\/([^"]+\.js)"/.exec(html.text)[1]
  for (const path of ['/assets/' + asset, '/api/gate?asset=' + asset]) {
    assert.equal((await send(path)).status, 403)
    assert.equal((await send(path, { cookie })).status, 200)
  }
  const videos = (await readdir('private-site/assets')).filter(name => name.endsWith('.mp4'))
  assert.equal(videos.length, 8)
  for (const name of videos) {
    const file = await readFile('private-site/assets/' + name)
    const size = file.length
    for (const path of ['/assets/' + name, '/api/gate?asset=' + name]) {
      for (const opts of [{}, { method: 'HEAD' }, { range: 'bytes=0-1' }]) {
        const denied = await send(path, opts)
        assert.equal(denied.status, 403)
        assert.equal(denied.headers['content-range'], undefined)
        assert.equal(denied.body.length, 0)
      }
      const head = await send(path, { cookie, method: 'HEAD', range: 'bytes=0-1' })
      assert.equal(head.status, 200)
      assert.equal(head.headers['content-type'], 'video/mp4')
      assert.equal(head.headers['content-length'], String(size))
      assert.equal(head.headers['accept-ranges'], 'bytes')
      assert.equal(head.body.length, 0)
      const full = await send(path, { cookie })
      assert.equal(full.status, 200)
      assert.equal(full.headers['content-type'], 'video/mp4')
      assert.equal(full.headers['content-length'], String(size))
      assert.ok(full.body.equals(file))
      for (const [range, start, end] of [
        ['bytes=0-1', 0, 1], ['bytes=-24', size - 24, size - 1],
        [`bytes=${size - 8}-`, size - 8, size - 1],
        [`bytes=${size - 4}-${size + 12}`, size - 4, size - 1],
      ]) {
        const part = await send(path, { cookie, range })
        assert.equal(part.status, 206)
        assert.equal(part.headers['content-type'], 'video/mp4')
        assert.equal(part.headers['content-length'], String(end - start + 1))
        assert.equal(part.headers['content-range'], `bytes ${start}-${end}/${size}`)
        assert.deepEqual(part.body, file.subarray(start, end + 1))
      }
      for (const range of [`bytes=${size}-`, 'bytes=-0', 'bytes=10-1', 'bytes=0-1,3-5']) {
        const invalid = await send(path, { cookie, range })
        assert.equal(invalid.status, 416)
        assert.equal(invalid.headers['content-range'], `bytes */${size}`)
        assert.equal(invalid.body.length, 0)
      }
    }
  }
  assert.equal((await send('/api/gate?asset=..%2Findex.html', { cookie })).status, 404)
  assert.equal((await send('/.env.local', { cookie })).status, 404)
  assert.match((await send('/', { cookie: cookie + '0' })).text, /id="password"/)
  const logout = await send('/api/gate', { cookie, form: { action: 'logout' } })
  assert.match(logout.cookie, /Max-Age=0/)
  process.env.TKO_GATE_CONFIG = await makeConfig(secret)
  assert.match((await send('/', { cookie })).text, /id="password"/)
  for (let i = 0; i < 8; i++) {
    assert.equal((await send('/api/gate', { form: { password: '' } })).status, 401)
  }
  assert.equal((await send('/api/gate', { form })).status, 429)
})
