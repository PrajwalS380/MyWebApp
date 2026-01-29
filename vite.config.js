import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'framer-motion', 'react-router-dom'],
          'three-core': ['three', '@react-three/fiber'],
          'three-drei': ['@react-three/drei'],
        }
      }
    }
  }
})
