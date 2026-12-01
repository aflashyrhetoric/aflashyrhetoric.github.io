import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Vite only builds the JS/CSS bundle into static/ — Hugo then copies static/
// into public/ alongside the rendered pages.
export default defineConfig({
  plugins: [tailwindcss()],
  // IMPORTANT: Vite's default publicDir is ./public, which here is Hugo's
  // output / deploy worktree. Leaving it on copies the whole built site
  // (and public/.git) into static/.
  publicDir: false,
  build: {
    outDir: 'static',
    emptyOutDir: false,
    rollupOptions: {
      input: 'src/main.js',
      output: {
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: (asset) =>
          asset.names?.some((n) => n.endsWith('.css'))
            ? 'css/styles.css'
            : 'assets/[name][extname]',
      },
    },
  },
})
