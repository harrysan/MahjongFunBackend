/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// In dev the Go server runs on :8080; /ws is proxied to it.
// BASE_PATH builds the app for a sub-folder, e.g. BASE_PATH=/mff/ npm run build
// serves it at http://host/mff/ and connects to ws://host/mff/ws.
// host: true also serves on the LAN so friends on the same network can join
// (Vite prints the "Network:" URL to open).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [vue()],
  server: {
    host: true,
    proxy: {
      '/ws': { target: 'ws://localhost:8080', ws: true },
    },
  },
  // Unit tests (npm test). Browser tests live in e2e/ and run with Playwright.
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.ts'],
  },
})
