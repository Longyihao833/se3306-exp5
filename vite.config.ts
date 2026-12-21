import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // 部署到子路径时（如 https://域名/blog/），这里要和路由的 createWebHistory 参数保持一致
  base: '/',
  plugins: [vue()],
})
