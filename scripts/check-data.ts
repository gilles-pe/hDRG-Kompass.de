/**
 * Validates src/data/hybridDrgProcedures.ts against the catalog year the site claims.
 *
 * Catalog year Y = the year in the FachbereichePage disclaimer
 * ("Fallpauschalenverordnung YYYY" or "Hybrid-DRG-Vergütungsvereinbarung YYYY"). Rules:
 *  - the calculator's "Basis-Erlös (Stand YYYY…)" text names the same year Y
 *  - every entry's year is Y or Y-1 (Y-1 is allowed as comparison only)
 *  - every procedure id has an entry for Y
 *  - (year, id) pairs are unique
 *  - required fields are present and well-formed (incl. same_day_id, same_day_price, base_drg)
 *
 * Run with: npm run check:data
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { hybridDrgProcedures } from '../src/data/hybridDrgProcedures'

const root = fileURLToPath(new URL('..', import.meta.url))
const errors: string[] = []

function readYear(file: string, pattern: RegExp, label: string): number | null {
  const text = readFileSync(root + file, 'utf8')
  const match = text.match(pattern)
  if (!match) {
    errors.push(`${file}: ${label} not found (pattern ${pattern})`)
    return null
  }
  return Number(match[1])
}

const catalogYear = readYear(
  'src/pages/FachbereichePage.tsx',
  /(?:Fallpauschalenverordnung|Hybrid-DRG-Vergütungsvereinbarung)\s+(\d{4})/,
  'FPV year in disclaimer',
)
const calculatorYear = readYear(
  'src/components/HybridDrgCalculator.tsx',
  /Basis-Erlös \(Stand (\d{4})\b/,
  '"Basis-Erlös (Stand YYYY)" text',
)

if (catalogYear !== null && calculatorYear !== null && catalogYear !== calculatorYear) {
  errors.push(
    `Calculator says "Stand ${calculatorYear}" but the Fachbereiche disclaimer says FPV ${catalogYear}`,
  )
}

const ID_PATTERN = /^[A-Z]\d{2}[A-Z]$/
const SAME_DAY_ID_PATTERN = /^[A-Z]\d{3}$/

function checkPrice(where: string, field: string, value: unknown) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    errors.push(`${where}: ${field} must be a positive number`)
  } else if (Math.round(value * 100) / 100 !== value) {
    errors.push(`${where}: ${field} ${value} has more than 2 decimals`)
  }
}
const DISCLAIMER_KEYS = new Set(['standard'])
const TEXT_FIELDS = ['title', 'category', 'description', 'restrictions'] as const

const seen = new Set<string>()
const idsWithCurrentYear = new Set<string>()
const allIds = new Set<string>()

hybridDrgProcedures.forEach((p, index) => {
  const where = `entry #${index} (${p.year ?? '?'} ${p.id ?? '?'})`

  if (typeof p.id !== 'string' || !ID_PATTERN.test(p.id)) {
    errors.push(`${where}: id "${p.id}" does not look like a DRG code (e.g. I20N)`)
  }
  for (const field of TEXT_FIELDS) {
    if (typeof p[field] !== 'string' || p[field].trim() === '') {
      errors.push(`${where}: ${field} is missing or empty`)
    }
  }
  if (!Number.isInteger(p.year)) {
    errors.push(`${where}: year is not an integer`)
  } else if (catalogYear !== null && p.year !== catalogYear && p.year !== catalogYear - 1) {
    errors.push(`${where}: year ${p.year} is outside the catalog window ${catalogYear - 1}–${catalogYear}`)
  }
  checkPrice(where, 'base_price', p.base_price)
  // Fields added with the 2027 Vergütungsvereinbarung (Anlage 2b); read loosely so the
  // check also compiles against older data files.
  const row = p as unknown as Record<string, unknown>
  checkPrice(where, 'same_day_price', row.same_day_price)
  if (typeof row.same_day_id !== 'string' || !SAME_DAY_ID_PATTERN.test(row.same_day_id)) {
    errors.push(`${where}: same_day_id "${row.same_day_id}" does not look like e.g. I207`)
  }
  if (typeof row.base_drg !== 'string' || !ID_PATTERN.test(row.base_drg)) {
    errors.push(`${where}: base_drg "${row.base_drg}" does not look like a DRG code (e.g. I20F)`)
  }
  if (!DISCLAIMER_KEYS.has(p.disclaimer_key)) {
    errors.push(`${where}: unknown disclaimer_key "${p.disclaimer_key}"`)
  }

  const key = `${p.year}-${p.id}`
  if (seen.has(key)) errors.push(`${where}: duplicate entry for ${key}`)
  seen.add(key)
  allIds.add(p.id)
  if (p.year === catalogYear) idsWithCurrentYear.add(p.id)
})

if (catalogYear !== null) {
  const stale = [...allIds].filter((id) => !idsWithCurrentYear.has(id))
  if (stale.length) {
    errors.push(`${stale.length} procedure(s) have no ${catalogYear} price: ${stale.join(', ')}`)
  }
}

if (errors.length) {
  console.error(`Procedure data check failed (${errors.length} problem(s)):`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

const counts = new Map<number, number>()
for (const p of hybridDrgProcedures) counts.set(p.year, (counts.get(p.year) ?? 0) + 1)
const summary = [...counts].sort().map(([y, n]) => `${n}×${y}`).join(', ')
console.log(`Procedure data OK: ${hybridDrgProcedures.length} entries (${summary}), catalog year ${catalogYear}`)
