import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig(({ mode }) => {
  return {
    plugins: [dts({ tsconfigPath: './tsconfig.json', entryRoot: 'src' })],

    build: {
      lib: {
        entry: './src/index.ts',
        fileName: 'vthree',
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
