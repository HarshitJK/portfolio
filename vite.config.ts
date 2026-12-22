import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
    fs: {
      deny: [
        process.cwd().replaceAll('\\', '/') + '/*.pdf',
        '**/*.pem',
        '**/.env*',
        '**/.git/**',
      ],
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/three/build/')) return 'engine'
          if (id.includes('/@react-three/fiber/')) return 'fiber'
        },
      },
    },
  },
})
