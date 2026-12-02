import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

/**
 * Inline plugin that copies the CNAME file into the dist/ output
 * after the bundle is written, so GitHub Pages custom domain works.
 */
function copyCnamePlugin() {
  return {
    name: 'copy-cname',
    closeBundle() {
      const src = path.resolve(__dirname, 'CNAME')
      const dest = path.resolve(__dirname, 'dist', 'CNAME')
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    copyCnamePlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
