import react from '@vitejs/plugin-react'
import sharp from 'sharp'
import { defineConfig, runnerImport } from 'vite'

export const site = new URL('https://chinomso-augustine.github.io/Industrial-Design-Portfolio-/')

// Use Vite's finished HTML template so every page references the same hashed assets.
function prerenderPortfolio() {
  return {
    name: 'prerender-portfolio',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_, bundle) {
      const entry = bundle['index.html']
      const template = entry.source
      const root = '<div id="root"></div>'
      if (!template.includes(root) || !template.includes('<!--page-head-->')) {
        throw new Error('Missing portfolio placeholders in index.html')
      }
      const { module } = await runnerImport('./src/prerender.jsx', { base: site.pathname })
      const pages = module.renderPages(site)
      const previews = new Map()
      for (const { file, head, body, preview, thumbnails } of pages) {
        previews.set(preview.fileName, preview)
        for (const { src, thumbnail } of thumbnails) {
          const fileName = decodeURIComponent(thumbnail.slice(site.pathname.length))
          previews.set(fileName, { fileName, src, width: 800, format: 'webp' })
        }
        const html = template
          .replace('<!--page-head-->', () => head)
          .replace(root, () => `<div id="root">${body}</div>`)
        if (file === 'index.html') entry.source = html
        else this.emitFile({ type: 'asset', fileName: file, source: html })
      }

      // Generate each preview once, keeping gallery originals for the lightbox.
      for (const { fileName, src, width, height, format } of previews.values()) {
        const url = new URL(src, site)
        if (!url.href.startsWith(site.href)) throw new Error(`Expected a local image: ${src}`)
        const path = decodeURIComponent(url.pathname.slice(site.pathname.length))
        const image = sharp(`public/${path}`).autoOrient()
        if (format === 'webp') {
          image.resize({ width, withoutEnlargement: true }).webp({ quality: 83 })
        } else {
          image.resize(width, height, { fit: 'contain', background: '#fff' })
            .flatten({ background: '#fff' })
            .jpeg({ quality: 85 })
        }
        this.emitFile({ type: 'asset', fileName, source: await image.toBuffer() })
      }

      const urls = pages.map(({ url }) => `  <url><loc>${url}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? site.pathname : '/',
  plugins: [react(), prerenderPortfolio()],
  optimizeDeps: {
    // The Rhino viewer is loaded on demand, so prepare its dependencies at startup.
    include: [
      'three',
      'three/addons/loaders/3DMLoader.js',
      'three/addons/controls/TrackballControls.js',
      'three/addons/environments/RoomEnvironment.js',
    ],
  },
}))
