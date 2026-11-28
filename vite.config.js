import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built site work from any folder (GitHub Pages, cPanel, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'postfx-vendor': ['@react-three/postprocessing', 'postprocessing'],
          'motion-vendor': ['gsap', 'lenis'],
        },
      },
    },
  },
})
