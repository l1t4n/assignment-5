import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/assignment-5/', // GitHub Pages serves the site at l1t4n.github.io/assignment-5/
  plugins: [tailwindcss()],
})
