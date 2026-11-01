import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': './src',
    },
  },
  test: {
    environment: 'node',
    include: ['__test__/**/*.{test,spec}.ts'],
  },
})
