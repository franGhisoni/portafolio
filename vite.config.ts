import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Preloads the display font, so the first paint already has the right letter widths. */
const preloadFont = (): Plugin => ({
  name: 'preload-font',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle }) => {
      const font = Object.keys(bundle ?? {}).find((f) => f.includes('archivo-latin-wdth-normal'))
      if (!font) return []
      return [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${font}`, crossorigin: '' }, injectTo: 'head' }]
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadFont()],
})
