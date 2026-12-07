import { useId, useMemo, useState } from 'react'
import CalculatorShareActions from './CalculatorShareActions'
import { buildPageLevelUrl } from '../utils/calculatorShare'
import { currencyFormatter, dateTimeFormatter } from '../utils/formatters'

// Accepts German input such as "2.400", "2400" or "2.400,50"; the dot is a thousands separator.
function parseGermanNumber(value: string) {
  const normalized = value.replace(/[\s.€]/g, '').replace(',', '.')
  if (!normalized) return NaN
  return Number(normalized)
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('de-DE').format(Math.round(value))
}
const FORMULA_TEXT = 'OPs/Woche × Wochen/Jahr × Pauschale je Fall'

function RevenueCalculator() {
  const reactId = useId()
  const [opsPerWeek, setOpsPerWeek] = useState('')
  const [weeksPerYear, setWeeksPerYear] = useState('40')
  const [feePerCase, setFeePerCase] = useState('')

  const result = useMemo(() => {
    const ops = parseGermanNumber(opsPerWeek)
    const weeks = parseGermanNumber(weeksPerYear)
    const fee = parseGermanNumber(feePerCase)
    if (!Number.isFinite(ops) || !Number.isFinite(weeks) || !Number.isFinite(fee)) return null
    if (!ops || !weeks || !fee) return null
    if (ops < 0 || weeks < 0 || fee < 0) return null
    return ops * weeks * fee
  }, [opsPerWeek, weeksPerYear, feePerCase])
  const printTargetId = `revenue-calc-${reactId.replace(/[^a-zA-Z0-9_-]+/g, '')}`
  const pageLevelUrl = buildPageLevelUrl() || 'nicht verfügbar'

  return (
    <section className="calculator" id={printTargetId}>
      <div className="calculator-header">
        <h1>Jahresumsatz aus Hybrid-DRG-Eingriffen</h1>
        <p>Schätzung auf Basis Ihrer Fallzahl und Pauschale je Eingriff. Das ist Umsatz, kein Gewinn: Sachkosten, Personal und Räume gehen davon noch ab.</p>
      </div>
      <CalculatorShareActions
        printTargetId={printTargetId}
        buildMailPayload={() => {
          const subject = 'hDRG-Kompass.de | Berechnung teilen | Jahresumsatz-Rechner'
          const bodyLines = [
            'Guten Tag,',
            '',
            'anbei die aktuelle Berechnung aus dem hDRG-Kompass zur gemeinsamen Abstimmung.',
            '',
            'RECHNER',
            '- Jahresumsatz aus Hybrid-DRG-Eingriffen',
            `- Zeitpunkt: ${dateTimeFormatter.format(new Date())}`,
            '',
            'BERECHNUNG',
            `- OPs pro Woche: ${opsPerWeek || 'nicht gesetzt'}`,
            `- Wochen pro Jahr: ${weeksPerYear || 'nicht gesetzt'}`,
            `- Pauschale je Fall: ${
              feePerCase ? currencyFormatter.format(parseGermanNumber(feePerCase)) : 'nicht gesetzt'
            }`,
            `- Umsatz pro Jahr: ${result ? currencyFormatter.format(result) : 'nicht berechnet'}`,
            `- Formel: ${FORMULA_TEXT}`,
            '',
            'QUELLE',
            '- Website: hDRG-Kompass.de',
            `- Rechner-Link: ${pageLevelUrl}`,
            '',
            'HINWEIS',
            '- Schätzung auf Basis Ihrer Fallzahl und Pauschale je Eingriff. Das ist Umsatz, kein Gewinn: Sachkosten, Personal und Räume gehen davon noch ab.',
            '',
            'Viele Grüße',
          ]

          return { subject, body: bodyLines.join('\n') }
        }}
      />
      <div className="calculator-grid">
        <label className="field">
          <span>OPs pro Woche</span>
          <input
            inputMode="numeric"
            type="text"
            value={opsPerWeek}
            onChange={(event) => setOpsPerWeek(event.target.value)}
            placeholder="z. B. 8"
          />
        </label>
        <label className="field">
          <span>Wochen pro Jahr</span>
          <input
            inputMode="numeric"
            type="text"
            value={weeksPerYear}
            onChange={(event) => setWeeksPerYear(event.target.value)}
            placeholder="z. B. 40"
          />
        </label>
        <label className="field">
          <span>Pauschale je Fall (EUR)</span>
          <input
            inputMode="decimal"
            type="text"
            value={feePerCase}
            onChange={(event) => setFeePerCase(event.target.value)}
            placeholder="z. B. 2.400"
          />
        </label>
        <div className="calculator-result">
          <span>Umsatz pro Jahr</span>
          <strong>{result ? `${formatNumber(result)} EUR` : '—'}</strong>
          <small>Formel: {FORMULA_TEXT}</small>
        </div>
      </div>
    </section>
  )
}

export default RevenueCalculator
