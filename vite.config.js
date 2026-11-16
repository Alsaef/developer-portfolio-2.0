import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['pdfjs-dist/build/pdf.worker.entry'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-particles': ['react-tsparticles', 'tsparticles'],
          'vendor-icons': ['react-icons'],
          'vendor-misc': ['react-helmet-async', '@formspree/react'],
        }
      }
    }
  }
})
