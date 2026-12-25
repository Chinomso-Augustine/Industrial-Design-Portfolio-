import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { sep } from 'node:path'
import { parse } from 'parse5'
import sharp from 'sharp'
import { runnerImport } from 'vite'
import { site } from '../vite.config.js'

// Inspect the published files without executing the client bundle.
const read = (file) => readFileSync(`dist/${file}`, 'utf8')
const sitemap = read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url)
const { module: { pages } } = await runnerImport('./src/pages.js', { base: site.pathname })
assert.deepEqual(urls, pages.map(({ path }) => new URL(path, site).href))
assert.equal(new Set(urls).size, pages.length, 'Duplicate page URLs')

// Exact spelling matters on GitHub Pages, even on a case-insensitive development machine.
const files = new Set(readdirSync('dist', { recursive: true }).map((name) => name.replaceAll(sep, '/')))
const checked = new Set()
function checkLink(ref, from) {
  const url = new URL(ref, from)
  if (url.origin !== site.origin) return
  assert.ok(ref && !/\s/.test(ref), `Invalid or unencoded URL "${ref}" in ${from}`)
  assert.ok(url.pathname.startsWith(site.pathname), `Outside Pages base: ${ref} in ${from}`)
  const path = decodeURIComponent(url.pathname.slice(site.pathname.length))
  const file = url.pathname.endsWith('/') ? path + 'index.html' : path
  if (!checked.has(file)) {
    assert.ok(files.has(file) && statSync(`dist/${file}`).isFile(), `Missing ${file} linked from ${from}`)
    checked.add(file)
  }
  return file
}

function* elements(node) {
  if (node.tagName) yield node
  for (const child of node.childNodes ?? []) yield* elements(child)
}

const attr = (node, key) => node.attrs.find(({ name }) => name === key)?.value
const text = (node) => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('')
const normalize = (value) => value.trim().replace(/\s+/g, ' ')

function checkProject(nodes, project) {
  const heading = nodes.find((node) => node.tagName === 'h1')
  assert.equal(text(heading), project.title)
  assert.ok(nodes.some((node) => attr(node, 'class') === 'project-metadata'), `Missing details for ${project.id}`)

  // A page with only the introductory text would still have a heading and paragraphs.
  const paragraphs = new Set(nodes.filter((node) => node.tagName === 'p').map((node) => normalize(text(node))))
  const sections = (project.sections ?? []).flatMap((section) => [section, ...(section.subsections ?? [])])
  const copy = [project.summary, ...(project.overview?.paragraphs ?? []), ...sections.map(({ body }) => body)]
  for (const paragraph of copy.filter(Boolean)) {
    assert.ok(paragraphs.has(normalize(paragraph)), `Missing paragraph on ${project.id}: ${paragraph.slice(0, 60)}`)
  }
  const details = [
    project.overview?.title,
    ...(project.overview?.features ?? []).flatMap(({ title, body }) => [title, body]),
    ...sections.flatMap(({ title, bullets, steps }) => [title, ...(bullets ?? []), steps?.title, ...(steps?.items ?? [])]),
  ]
  const rendered = new Set(nodes.filter(({ tagName }) => ['h2', 'h3', 'dt', 'dd', 'li'].includes(tagName))
    .map((node) => normalize(text(node))))
  for (const item of details.filter(Boolean)) {
    assert.ok(rendered.has(normalize(item)), `Missing text on ${project.id}: ${item.slice(0, 60)}`)
  }
}

const homeLinks = new Set()
for (const { path, project, title, description } of pages) {
  const url = new URL(path, site).href
  const html = read(checkLink(url, site))
  const nodes = [...elements(parse(html, { scriptingEnabled: false }))]
  const head = [...elements(nodes.find((node) => node.tagName === 'head'))]
  const main = nodes.find((node) => node.tagName === 'main')
  assert.ok(main, `Missing static main on ${path}`)
  const content = [...elements(main)]
  for (const tag of ['h1', 'p']) {
    assert.ok(content.some((node) => node.tagName === tag && text(node).trim()), `Missing ${tag} on ${path}`)
  }

  const meta = new Map()
  for (const node of head.filter((node) => node.tagName === 'meta')) {
    const key = attr(node, 'property') || attr(node, 'name')
    const value = attr(node, 'content') ?? ''
    if (/^(robots|.*bot(?:-\w+)?)$/i.test(key)) {
      assert.doesNotMatch(value, /\b(noindex|nofollow|nosnippet|none)\b/i, `Restricted ${key} on ${path}`)
    }
    meta.set(key, value)
  }
  const canonical = head.find((node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical')
  assert.ok(canonical && attr(canonical, 'href') === url, `Missing canonical URL for ${path}`)
  assert.equal(meta.get('description'), description, `Invalid description on ${path}`)
  assert.equal(meta.get('og:title'), title, `Invalid og:title on ${path}`)
  assert.equal(meta.get('og:description'), description, `Invalid og:description on ${path}`)
  assert.equal(meta.get('og:url'), url, `Invalid og:url on ${path}`)
  const image = meta.get('og:image')
  assert.ok(image?.startsWith(site.href), `Missing absolute preview URL for ${path}`)
  const preview = `dist/${checkLink(image, url)}`
  const { width, height, format } = await sharp(preview).metadata()
  assert.equal(meta.get('og:image:type'), `image/${format}`)
  assert.equal(meta.get('og:image:width'), String(width))
  assert.equal(meta.get('og:image:height'), String(height))
  assert.ok(statSync(preview).size < 5_000_000, `Oversized link preview for ${path}`)

  const schema = head.find((node) => attr(node, 'type') === 'application/ld+json')
  assert.ok(schema, `Missing structured data on ${path}`)
  const data = JSON.parse(text(schema))
  assert.equal(data.url, url)
  if (project) {
    assert.equal(data.name, project.title)
    checkProject(content, project)
  }
  for (const node of nodes) {
    for (const { name, value } of node.attrs) {
      if (['href', 'src', 'poster', 'data-model-src'].includes(name)) checkLink(value, url)
    }
    if (path === site.pathname && node.tagName === 'a' && !/\bnofollow\b/i.test(attr(node, 'rel'))) {
      homeLinks.add(attr(node, 'href'))
    }
  }
}
for (const { path } of pages) assert.ok(homeLinks.has(path), `Unlinked page ${path}`)

for (const file of files) {
  if (!file.endsWith('.css')) continue
  for (const [, ref] of read(file).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    checkLink(ref, new URL(file, site))
  }
}
console.log(`Verified ${pages.length} static pages, project text, previews, sitemap and ${checked.size} local files`)
