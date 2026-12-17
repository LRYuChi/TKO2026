import { readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { makeConfig } from './key.mjs'

if (!process.stdin.isTTY) throw new Error('Run npm run gate:setup in an interactive terminal.')
const output = new Writable({ write(_chunk, _enc, cb) { cb() } })
const input = createInterface({ input: process.stdin, output, terminal: true })
const prompt = async text => {
  process.stdout.write(text)
  const value = await input.question('')
  process.stdout.write('\n')
  return value
}
let password
try {
  password = await prompt('設定預覽密碼（不顯示輸入內容） ')
  if (password !== await prompt('再次輸入密碼 ')) throw new Error('兩次密碼不同，設定未變更。')
} finally {
  input.close()
}
const config = await makeConfig(password)
let old = ''
try { old = readFileSync('.env.local', 'utf8') }
catch (error) { if (error.code !== 'ENOENT') throw error }
const keep = old.split(/\r?\n/).filter(line => !/^\s*(?:export\s+)?TKO_GATE_CONFIG\s*=/.test(line))
writeFileSync('.env.local', [...keep, 'TKO_GATE_CONFIG=' + config, ''].join('\n').trimStart(), { mode: 0o600 })
console.log('已更新 .env.local。請重新啟動本機服務。')
