import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 👈 1. นำเข้าปลั๊กอิน

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(), // 👈 2. ใส่ปลั๊กอินตรงนี้เพื่อให้ Tailwind CSS ทำงาน
  ],
})