import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('leaflet') &&
            !dep.includes('HomePageBelowFold') &&
            !dep.includes('GtmLoader') &&
            !dep.includes('ConsentBanner') &&
            !dep.includes('CfWebAnalytics') &&
            !dep.includes('FloatingContactFab'),
        ),
    },
    // Let Vite preserve dynamic import boundaries instead of grouping React and
    // react-leaflet into manually connected vendor chunks.
    manifest: true,
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
