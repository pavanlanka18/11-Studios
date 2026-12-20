import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Scan only the site: the untracked handoff folder holds a three.js prototype whose imports aren't installed.
  optimizeDeps: { entries: ['index.html'] },
})
