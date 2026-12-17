import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { allowRequest } from './maintenance/access.mjs'

// The locked screen is a single document. No private app CSS, JS or media is
// needed to render the form, even with browser JavaScript disabled.
function screen() {
  const read = (file: string) => readFileSync(file, 'utf8')
  const data = (file: string) => readFileSync(file).toString('base64')
  return read('maintenance/page.html')
    .replace('{{css}}', () => read('node_modules/@master/ui/dist/base.css') + read('maintenance/page.css'))
    .replace('{{logo}}', () => read('assets/lockup-hero-cover.svg'))
    .replace('{{discs}}', data('assets/tko-striped-discs-top.webp'))
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'tko-private-preview',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'maintenance.html', source: screen() })
      },
      configureServer(server) {
        const config = loadEnv(mode, process.cwd(), 'TKO_GATE_CONFIG').TKO_GATE_CONFIG
        server.middlewares.use(async (req, res, next) => {
          try {
            if (await allowRequest(req, res, config, screen)) next()
          } catch {
            res.writeHead(500).end()
          }
        })
      },
      // Even a direct "vite preview" must run the production request handler.
      configurePreviewServer(server) {
        server.middlewares.use(async (req, res) => {
          const { default: handler } = await import('./api/gate.js')
          process.env.TKO_GATE_CONFIG ??= loadEnv(mode, process.cwd(), 'TKO_GATE_CONFIG').TKO_GATE_CONFIG
          await handler(req, res)
        })
      },
    },
  ],
  base: './',
  build: { outDir: 'private-site' },
  server: { headers: { 'Cache-Control': 'private, no-store' } },
}))
