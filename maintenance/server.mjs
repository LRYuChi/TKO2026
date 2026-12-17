import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import handler from '../api/gate.js'

if (existsSync('.env.local')) process.loadEnvFile('.env.local')
// The private local review package has its own salted verifier and no signing
// key. It is never used for public hosts or bundled in a Vercel deployment.
const arg = name => {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}
const host = arg('--host') || process.env.HOST || '127.0.0.1'
const port = Number(arg('--port') || process.env.PORT || 4173)
if (!process.env.TKO_GATE_CONFIG && ['127.0.0.1', 'localhost', '::1'].includes(host) && existsSync('local-verifier')) {
  const verifier = readFileSync('local-verifier', 'utf8').trim()
  process.env.TKO_GATE_CONFIG = verifier + '.' + randomBytes(32).toString('hex')
}
if (!existsSync('private-site/maintenance.html')) throw new Error('請先執行 npm run build')
createServer(handler).listen(port, host, () => console.log('TKO preview  http://' + host + ':' + port))
