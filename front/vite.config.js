import { defineConfig } from 'vite'

// npm run dev 에서도 nginx와 같게 /api 를 백엔드로 넘긴다.
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: process.env.AX_API_PROXY_TARGET || 'http://localhost:8000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
