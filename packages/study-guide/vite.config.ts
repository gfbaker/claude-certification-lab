import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { syncProgressPlugin } from './sync-progress-plugin'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    syncProgressPlugin(resolve(__dirname, '../../docs/plans/study-plan.md')),
  ],
  server: { port: 3099 },
})
