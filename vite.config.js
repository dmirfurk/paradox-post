import tailwindEklentisi from '@tailwindcss/vite'
import reactEklentisi from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [reactEklentisi(), tailwindEklentisi()],
})
