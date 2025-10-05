import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
<<<<<<< HEAD
      '/api': 'http://localhost:4000'
=======
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false
      }
>>>>>>> d41273d9be84a08bfe7927789af85a33888164e0
    }
  }
})
