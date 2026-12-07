export type PageMeta = {
  title: string
  description: string
}

const SITE_NAME = 'hDRG-Kompass'

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: `${SITE_NAME}: Hybrid-DRG für Praxen und MVZ`,
    description:
      'Leitfaden zur Hybrid-DRG für niedergelassene Ärztinnen, Ärzte und MVZ: Leistungskatalog, Pauschalen und Rechner je Fachbereich.',
  },
  '/hybrid-drg': {
    title: `Hybrid-DRG erklärt | ${SITE_NAME}`,
    description:
      'Wie die Hybrid-DRG nach § 115f SGB V funktioniert: gleiche Pauschale in Klinik und Praxis, Sachkosten inklusive, Katalog und aktueller Stand.',
  },
  '/hybrid-drg-2027': {
    title: `Hybrid-DRG 2027 und 2028: Was sich für Praxen ändert | ${SITE_NAME}`,
    description:
      'Ab 2027 eigene Pauschalen ohne Übernachtung, ab 2028 entfällt die Hybrid-DRG. Alle 90 Kürzel, Zeitplan und Prüfliste für Praxen und MVZ.',
  },
  '/praxis': {
    title: `Umsatzrechner für Praxen | ${SITE_NAME}`,
    description:
      'Schätzen Sie den Jahresumsatz aus Hybrid-DRG-Eingriffen auf Basis Ihrer Fallzahl und Pauschale. Umsatz, kein Gewinn.',
  },
  '/fachbereiche': {
    title: `Fachbereiche und Pauschalen | ${SITE_NAME}`,
    description:
      'Hybrid-DRG-Eingriffe nach Fachbereich mit Pauschale pro Fall, Ausstattung und Rechner für das Jahresvolumen.',
  },
  '/kontakt': {
    title: `Kontakt | ${SITE_NAME}`,
    description: 'Fragen zur Hybrid-DRG in Ihrer Praxis? Schreiben Sie uns.',
  },
  '/impressum': {
    title: `Impressum | ${SITE_NAME}`,
    description: 'Impressum von hDRG-Kompass.de.',
  },
  '/datenschutz': {
    title: `Datenschutz | ${SITE_NAME}`,
    description: 'Datenschutzerklärung von hDRG-Kompass.de.',
  },
  '/partner-access': {
    title: `Partner | ${SITE_NAME}`,
    description: 'Informationen für Partner von hDRG-Kompass.de.',
  },
  '/customer-access': {
    title: `Praxisorganisation mit Sanoom | ${SITE_NAME}`,
    description: 'Angebot der Sanoom GmbH, Betreiber von hDRG-Kompass.de, zur Organisation ambulanter Eingriffe.',
  },
}

// Routes without their own entry (for example new pages) fall back to the home page text.
const FALLBACK_META: PageMeta = PAGE_META['/']

export const NOT_FOUND_ROBOTS_ID = 'not-found-robots'

export const NOT_FOUND_META: PageMeta = {
  title: `Seite nicht gefunden | ${SITE_NAME}`,
  description: 'Diese Seite gibt es auf hDRG-Kompass.de nicht.',
}

export function getPageMeta(pathname: string): PageMeta {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return PAGE_META[normalized] ?? FALLBACK_META
}
