import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /my_webpage/; everywhere else (Vercel, Render, local) it's at the root.
  base: process.env.GITHUB_ACTIONS ? '/my_webpage/' : '/',
  plugins: [react(), tailwindcss()],
})
