import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { resolve } from 'node:path'

// Normal build: two pages (index.html = website, learn.html = GS Academy) with shared, cacheable chunks.
// SINGLE=1 [ENTRY=learn] builds one self-contained HTML file for previews.
const single = process.env.SINGLE === '1'
const entry = process.env.ENTRY === 'learn' ? 'learn.html' : 'index.html'

export default defineConfig({
  base: './',
  define: { __NETLIFY__: JSON.stringify(process.env.NETLIFY === 'true') },
  plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
  build: {
    target: 'es2020',
    assetsInlineLimit: single ? 100_000_000 : 4096,
    rollupOptions: { input: single ? resolve(__dirname, entry) : { main: resolve(__dirname, 'index.html'), learn: resolve(__dirname, 'learn.html') } },
  },
})
