import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist-read',
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'read.html'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
