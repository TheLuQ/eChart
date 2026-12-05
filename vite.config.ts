import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { API_UPSTREAM } = loadEnv(mode, process.cwd(), '')
  const apiUpstream = API_UPSTREAM || 'http://127.0.0.1:5000'

  const isMock = mode === 'mock';
  const isEmulator = mode === 'emulator';

  return {
    plugins: [react()],
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/setupTests.ts'
    },
    server: {
      host: true,
      proxy: {
        '/api': apiUpstream,
        '/files': apiUpstream,
      },
    },
    resolve: {
      alias: {
        ...(isMock ? {
          './contexts/AuthProvider.tsx': resolve(
            __dirname,
            'src/contexts/AuthProvider.mock.tsx',
          ),
        } : {}),
        ...(isEmulator ? {
          './contexts/AuthProvider.tsx': resolve(
            __dirname,
            'src/contexts/AuthProvider.emulator.tsx',
          ),
        } : {})
      }
    },
  }
})
