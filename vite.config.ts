import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 配置：启用 React 插件，支持 Fast Refresh；允许发布沙箱域名访问
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
