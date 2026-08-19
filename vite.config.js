import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // Ensures relative asset paths resolve on GitHub Pages
  server: {
    port: 3000,
    open: true
  }
})
