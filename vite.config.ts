import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { sentryVitePlugin } from '@sentry/vite-plugin'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    // Sentry plugin for source map upload - only in production builds
    mode === 'production' && process.env.SENTRY_AUTH_TOKEN
      ? sentryVitePlugin({
          authToken: process.env.SENTRY_AUTH_TOKEN,
          org: 'lungi-landing', // Update with your Sentry organization slug
          project: 'lungi-landing',
          sourcemaps: {
            assets: './dist/**',
          },
          // Don't fail the build if Sentry upload fails
          errorHandler: (err) => {
            console.warn('Sentry source map upload failed:', err.message)
          },
        })
      : null,
  ].filter(Boolean),
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    // Code splitting
    rollupOptions: {
      output: {
        manualChunks: {
          'framer-motion': ['framer-motion'],
          'emailjs': ['@emailjs/browser'],
        },
      },
    },
    // Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: false,
      },
    },
    // Enable source maps for Sentry in production
    sourcemap: mode === 'production',
    // Target performance
    target: 'ES2020',
    // CSS minification
    cssCodeSplit: true,
  },
}))
