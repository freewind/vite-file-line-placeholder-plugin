import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileLinePlaceholderPlugin } from 'vite-file-line-placeholder-plugin'

export default defineConfig({
  plugins: [fileLinePlaceholderPlugin(), react()],
})
