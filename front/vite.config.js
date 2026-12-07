import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const proxy = { '/api': process.env.NAVER_API_TARGET ?? 'http://127.0.0.1:18081' };

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 15173, strictPort: true, proxy },
  preview: { host: '127.0.0.1', port: 15173, strictPort: true, proxy },
});
