import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/assignment-5/', // GitHub Pages serves the site at l1t4n.github.io/assignment-5/
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      // Two pages: the landing page and the Privacy & Cookie page
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
      },
    },
  },
})
