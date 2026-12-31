import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://swain.pro',
  output: 'static',
  compressHTML: true,
  integrations: [react()],
  vite: { plugins: [tailwindcss()], build: { cssMinify: 'esbuild', minify: 'esbuild' } },
  build: { assets: '_assets', inlineStylesheets: 'auto' },
})
