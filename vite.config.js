import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// GitHub Pages serves a project repo under /<repo>/, so assets and links need that prefix.
export default defineConfig({
  plugins: [react()],
  base: process.env.SITE_BASE || '/Kaumodaki.ai/',
  ssr: { noExternal: ['lucide-react'] },
})
