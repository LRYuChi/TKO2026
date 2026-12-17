import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const derive = promisify(scrypt)
const cost = { N: 65536, r: 8, p: 1, maxmem: 96 * 1024 * 1024 }

// Keep the verifier server-side. A separate random key signs short-lived cookies.
export async function makeConfig(password) {
  if (!password || Buffer.byteLength(password) > 256) throw new Error('Invalid password length')
  const salt = randomBytes(16)
  const digest = await derive(password, salt, 32, cost)
  return [salt, digest, randomBytes(32)].map(bytes => bytes.toString('hex')).join('.')
}

export function parseConfig(value) {
  if (!/^[a-f0-9]{32}\.[a-f0-9]{64}\.[a-f0-9]{64}$/.test(value || '')) return null
  const [salt, digest, key] = value.split('.').map(hex => Buffer.from(hex, 'hex'))
  return {
    key,
    async matches(password) {
      if (!password || Buffer.byteLength(password) > 256) return false
      return timingSafeEqual(digest, await derive(password, salt, digest.length, cost))
    },
  }
}
