#!/usr/bin/env node
// Verifies every internal link and fragment in the built site. VitePress's
// ignoreDeadLinks does not validate anchors against generated heading slugs,
// so this crawler walks the output HTML and checks both the target page and
// the fragment it names.
//
// Usage: npm run build && npm run check:links

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const DIST = resolve(import.meta.dirname, '../docs/.vitepress/dist')

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walk(path, out)
    else if (entry.name.endsWith('.html')) out.push(path)
  }
  return out
}

function detectBase() {
  if (process.env.DOCS_BASE) return process.env.DOCS_BASE.replace(/\/+$/, '')
  const html = readFileSync(join(DIST, 'index.html'), 'utf8')
  const match = html.match(/(?:href|src)="([^"]*?)assets\/[^"]*\.(?:js|css)"/)
  return match ? match[1].replace(/\/+$/, '') : ''
}

const BASE = detectBase()

function candidates(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0])
  const absolute = join(DIST, clean)
  if (clean.endsWith('/')) return [`${absolute}/index.html`]
  return [absolute, `${absolute}.html`, join(absolute, 'index.html')]
}

const idsCache = new Map()
function idsOf(file) {
  let ids = idsCache.get(file)
  if (ids) return ids
  ids = new Set()
  for (const match of readFileSync(file, 'utf8').matchAll(/\sid="([^"]*)"/g)) {
    ids.add(match[1])
  }
  idsCache.set(file, ids)
  return ids
}

const pages = walk(DIST)
const broken = []

for (const page of pages) {
  const pageUrl = '/' + page.slice(DIST.length + 1).split('\\').join('/')
  const html = readFileSync(page, 'utf8')

  for (const match of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const raw = match[1].replace(/&amp;/g, '&')
    if (!raw) continue
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) continue

    const hashAt = raw.indexOf('#')
    const target = hashAt === -1 ? raw : raw.slice(0, hashAt)
    const fragment = hashAt === -1 ? '' : decodeURIComponent(raw.slice(hashAt + 1))

    let urlPath
    if (!target) {
      urlPath = pageUrl
    } else if (target.startsWith('/')) {
      urlPath = BASE && target.startsWith(BASE + '/') ? target.slice(BASE.length) : target
    } else {
      urlPath = new URL(target, 'https://example.invalid' + pageUrl).pathname
    }

    const hit = candidates(urlPath).find((file) => existsSync(file))
    if (!hit) {
      broken.push([pageUrl, raw, 'missing page'])
    } else if (fragment && !idsOf(hit).has(fragment)) {
      broken.push([pageUrl, raw, 'missing anchor'])
    }
  }
}

if (broken.length) {
  for (const [page, href, why] of broken) {
    console.error(`✗ ${page}  ${href}  (${why})`)
  }
  console.error(`\n${broken.length} broken internal link(s) across ${pages.length} pages`)
  process.exit(1)
}

console.log(`OK: ${pages.length} pages, every internal link and anchor resolves`)
