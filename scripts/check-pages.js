import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runnerImport } from 'vite'

// Check the actual files that GitHub Pages will serve, without running browser code.
const read = (file) => readFileSync(`dist/${file}`, 'utf8')
const home = read('index.html')
const sitemap = read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url)
const site = new URL(urls[0])
const { module: { pages } } = await runnerImport('./src/pages.js', { base: site.pathname })
assert.deepEqual(urls, pages.map(({ path }) => new URL(path, site).href))
assert.equal(new Set(urls).size, pages.length, 'Duplicate page URLs')

for (const { path, project } of pages) {
  const html = read(path.slice(site.pathname.length) + 'index.html')
  const url = new URL(path, site).href
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
  assert.ok(main && /<h1\b[^>]*>[^<]+<\/h1>/.test(main), `Missing static content on ${path}`)
  assert.ok(home.includes(`href="${path}"`), `Unlinked page ${path}`)
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `Missing canonical URL for ${path}`)
  assert.match(html, /<meta name="description" content="[^"]+"/)
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(data.url, url)
  if (project) {
    assert.equal(data.name, project.title)
    assert.ok(main.includes('class="project-metadata"'), `Missing project details on ${path}`)
  }
}
console.log(`Verified ${pages.length} HTML pages and sitemap.xml`)
