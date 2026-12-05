import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' works for user.github.io/repo AND custom domains
export default defineConfig({ plugins: [react()], base: './' })
