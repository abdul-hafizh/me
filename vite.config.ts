import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Halaman statis terpisah agar bisa dibuka langsung tanpa rewrite server.
      input: {
        main: page('./index.html'),
        gyminPrivacy: page('./gymin/privacy-policy/index.html'),
        warungPrivacy: page('./warungjayaraya/privacy-policy/index.html'),
      },
    },
  },
})
