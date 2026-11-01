import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig(({ mode }) => {
  return {
    plugins: [dts({ tsconfigPath: './tsconfig.json', entryRoot: 'src' })],

    build: {
      lib: {
        entry: './src/index.ts',
        fileName: 'index',
        formats: ['es'],
      },
      emptyOutDir: mode === 'production',
      rollupOptions: {
        external: ['three', 'vue', /^three\//, /^@vthree\//],
      },
    },
    resolve: {
      alias: {
        '@': './src',
      },
    },
  }
})
