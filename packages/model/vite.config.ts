import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig(({ mode }) => {
  return {
    plugins: [dts({ tsconfigPath: './tsconfig.json' })],
    build: {
      lib: {
        entry: './src/index.ts',
        fileName: 'index',
        formats: ['es'],
      },
      emptyOutDir: mode === 'production',
    },
    resolve: {
      alias: {
        '@': './src',
      },
    },
  }
})
