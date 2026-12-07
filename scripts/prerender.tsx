import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import Layout from '../src/layout/Layout'
import { getPageMeta } from '../src/data/pageMeta'
import DatenschutzPage from '../src/pages/DatenschutzPage'
import HomePage from '../src/pages/HomePage'
import HybridDrgPage from '../src/pages/HybridDrgPage'
import HybridDrgWandelPage from '../src/pages/HybridDrgWandelPage'
import ImpressumPage from '../src/pages/ImpressumPage'
import KontaktPage from '../src/pages/KontaktPage'
import PraxisPage from '../src/pages/PraxisPage'

const DIST_DIR = path.resolve('dist')
const INDEX_PATH = path.join(DIST_DIR, 'index.html')

const PRE_RENDER_PATHS = ['/', '/hybrid-drg', '/hybrid-drg-2027', '/praxis', '/kontakt', '/impressum', '/datenschutz']

// eslint-disable-next-line react-refresh/only-export-components
function AppForRoute() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="hybrid-drg" element={<HybridDrgPage />} />
        <Route path="hybrid-drg-2027" element={<HybridDrgWandelPage />} />
        <Route path="praxis" element={<PraxisPage />} />
        <Route path="kontakt" element={<KontaktPage />} />
        <Route path="impressum" element={<ImpressumPage />} />
        <Route path="datenschutz" element={<DatenschutzPage />} />
      </Route>
    </Routes>
  )
}

function renderRoute(routePath: string) {
  return renderToString(
    <MemoryRouter initialEntries={[routePath]}>
      <AppForRoute />
    </MemoryRouter>
  )
}

function escapeAttribute(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function injectIntoTemplate(htmlTemplate: string, renderedApp: string, routePath: string) {
  const meta = getPageMeta(routePath)
  const canonicalUrl = `https://www.hdrg-kompass.de${routePath === '/' ? '/' : `${routePath}/`}`
  return htmlTemplate
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${renderedApp}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(meta.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${escapeAttribute(meta.description)}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${escapeAttribute(meta.title)}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${escapeAttribute(meta.description)}" />`
    )
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
}

function resolveOutputPath(routePath: string) {
  if (routePath === '/') {
    return INDEX_PATH
  }

  const directory = path.join(DIST_DIR, routePath.replace(/^\//, ''))
  return path.join(directory, 'index.html')
}

async function main() {
  const htmlTemplate = await readFile(INDEX_PATH, 'utf-8')

  for (const routePath of PRE_RENDER_PATHS) {
    const rendered = renderRoute(routePath)
    const outputHtml = injectIntoTemplate(htmlTemplate, rendered, routePath)
    const outputPath = resolveOutputPath(routePath)
    await mkdir(path.dirname(outputPath), { recursive: true })
    await writeFile(outputPath, outputHtml, 'utf-8')
  }

  console.log(`Prerendered routes: ${PRE_RENDER_PATHS.join(', ')}`)
}

main().catch((error) => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
