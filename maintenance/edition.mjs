// Never put the unreleased event sources, photographs or videos in the public
// Git tree. Only the deployment build and authorized editors need this module.
import {
  createCipheriv, createDecipheriv, createHash, hkdfSync, randomBytes,
} from 'node:crypto'
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { parseEnv } from 'node:util'
import { gzipSync, gunzipSync } from 'node:zlib'
import { parseConfig } from './key.mjs'

const archive = 'release/edition.enc'
const root = 'event-site'
const stamp = '.edition'
const fingerprint = data => createHash('sha256').update(data).digest('hex')
const readConfig = path => parseEnv(readFileSync(path, 'utf8')).TKO_GATE_CONFIG

// Separate the build key from the session HMAC key. This uses the random
// server secret, never the user's password, salt or password verifier.
function wrappingKey(config) {
  const auth = parseConfig(config?.trim())
  if (!auth) throw new Error('A valid TKO_GATE_CONFIG is required to open this edition.')
  return hkdfSync('sha256', auth.key, '', 'TKO private edition v1', 32)
}

function seal(data, key) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const encrypted = Buffer.concat([cipher.update(data), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted])
}

function open(data, key) {
  const cipher = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12))
  cipher.setAuthTag(data.subarray(12, 28))
  return Buffer.concat([cipher.update(data.subarray(28)), cipher.final()])
}

function checkName(name) {
  if (!/^([A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(jsx|css|json|js|svg|jpg|webp|mp4|woff2?|txt)$/.test(name)) {
    throw new Error('Unexpected file in edition: ' + name)
  }
}

function pack(configPaths) {
  if (!configPaths.length) throw new Error('Supply the paths of all authorized environment files.')
  const key = randomBytes(32)
  const recipients = configPaths.map(path => seal(key, wrappingKey(readConfig(path))).toString('base64'))
  const files = {}
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue
    if (!entry.isFile()) throw new Error('Only regular files can be packed.')
    const file = join(entry.parentPath, entry.name)
    const name = file.slice(root.length + 1).replaceAll('\\', '/')
    if (name === stamp) continue
    checkName(name)
    files[name] = readFileSync(file, 'base64')
  }
  if (!files['App.jsx']) throw new Error('Missing event-site/App.jsx')
  const body = seal(gzipSync(JSON.stringify(files)), key)
  const data = Buffer.concat([Buffer.from(JSON.stringify(recipients) + '\n'), body])
  writeFileSync(archive + '.tmp', data)
  renameSync(archive + '.tmp', archive)
  writeFileSync(join(root, stamp), fingerprint(data))
}

function unpack() {
  const data = readFileSync(archive)
  const hash = fingerprint(data)
  const split = data.indexOf(10)
  const recipients = JSON.parse(data.subarray(0, split))
  const wrapping = wrappingKey(process.env.TKO_GATE_CONFIG ??
    (existsSync('.env.local') ? readConfig('.env.local') : undefined))
  let key
  for (const envelope of recipients) {
    try {
      key = open(Buffer.from(envelope, 'base64'), wrapping)
      break
    } catch { /* Try the next authorized build key. */ }
  }
  if (!key) throw new Error('The configured server key does not match this edition.')
  if (existsSync(root)) {
    const marker = join(root, stamp)
    if (existsSync(marker) && readFileSync(marker, 'utf8') === hash) return
    throw new Error('Save your event-site edits and move the directory before changing editions.')
  }
  const files = JSON.parse(gunzipSync(open(data.subarray(split + 1), key)))
  const tmp = mkdtempSync('.event-site-')
  for (const [name, content] of Object.entries(files)) {
    checkName(name)
    const file = join(tmp, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content, { encoding: 'base64', flag: 'wx', mode: 0o600 })
  }
  writeFileSync(join(tmp, stamp), hash)
  renameSync(tmp, root)
}

if (process.argv[2] === 'pack') pack(process.argv.slice(3))
else if (process.argv[2] === 'open') unpack()
else throw new Error('Expected pack or open.')
