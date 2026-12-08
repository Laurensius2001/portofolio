import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    {
      name: 'safe-windows-watcher',
      configureServer(server) {
        server.watcher.on('error', (err: NodeJS.ErrnoException) => {
          if (err.code === 'EBUSY' || err.code === 'EPERM') {
            return
          }
          console.error(err)
        })
      },
    },
  ],
  server: {
    watch: {
      awaitWriteFinish: {
        stabilityThreshold: 350,
        pollInterval: 100,
      },
    },
  },
})
