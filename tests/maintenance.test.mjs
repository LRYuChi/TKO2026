import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer, request } from 'node:http'
import { randomBytes } from 'node:crypto'
import { makeConfig } from '../maintenance/key.mjs'
import gate from '../api/gate.js'

test('the app and its assets require the same valid session', async t => {
  const secret = randomBytes(24).toString('hex')
  const config = await makeConfig(secret)
  const server = createServer(gate)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const port = server.address().port

  function send(path, { cookie, form, origin } = {}) {
    const headers = { host: 'preview.example', 'content-type': 'application/x-www-form-urlencoded' }
    if (cookie) headers.cookie = cookie
    if (origin) headers.origin = origin
    return new Promise((resolve, reject) => {
      const req = request({ host: '127.0.0.1', port, method: form ? 'POST' : 'GET', path, headers }, res => {
        let text = ''
        res.setEncoding('utf8')
        res.on('data', chunk => { text += chunk })
        res.on('end', () => {
          assert.match(res.headers['cache-control'], /no-store/)
          assert.equal(text.includes(secret) || text.includes(config), false)
          resolve({ text, status: res.statusCode, cookie: res.headers['set-cookie']?.[0] })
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
  const asset = /src="\.\/assets\/([^"]+\.js)"/.exec(html.text)[1]
  for (const path of ['/assets/' + asset, '/api/gate?asset=' + asset]) {
    assert.equal((await send(path)).status, 403)
    assert.equal((await send(path, { cookie })).status, 200)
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
