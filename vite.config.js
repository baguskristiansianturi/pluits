import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages project sites are served from /pluits/.
  base: '/pluits/',
  // Keep the production bundle compatible with older Android System WebView
  // versions commonly found on Android 8.x devices.
  build: {
    target: 'chrome66',
    cssTarget: 'chrome66',
  },
})
