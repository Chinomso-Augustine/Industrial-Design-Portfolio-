import { runnerImport } from 'vite'

const { module: content } = await runnerImport('./src/content.js')

function checkAlt(src, alt) {
  if (typeof alt !== 'string' || alt.trim().split(/\s+/).length !== 2) {
    throw new Error(`Use exactly two words for the alt text of ${src}.`)
  }
}

function checkImages(item) {
  if (!item || typeof item !== 'object') return
  if (item.cover) checkAlt(item.cover, item.coverAlt)
  if (item.src) checkAlt(item.src, item.alt)

  for (const [key, value] of Object.entries(item)) {
    if (key !== 'model' && key !== 'video') checkImages(value)
  }
}

checkImages(content)
