// Buy / Consider / Avoid verdicts (verdict pivot, Heath approved 2026-12-27; Consider added 2027-01-01).
// Plan and rubric: command-center/VERDICT-ROADMAP-2026-12-27.md and command-center/verdicts/VERDICT-SHEET.md.
//
// Buy:      a documented 3-year in-home labor warranty on the model's own listing or the brand's own
//           warranty paper, a brand grade of B- or better, and no complaint pattern.
// Avoid:    3+ independent reports of the same failure pattern on that model, from 2+ source types,
//           within 24 months; or a brand graded F. Osaki, Titan and AmaMedics: named models only.
// Consider: everything else. Shows the brand grade and a "Try this instead" Buy chair.
// A verdict never changes because a chair earns a commission.

import { CHAIRS, Chair, priceBand, PriceBandKey } from './chairs'

export type VerdictKind = 'buy' | 'consider' | 'avoid'

export interface BrandGrade {
  grade: string
  reason: string
  brandSlug?: string
}

export interface Verdict {
  kind: VerdictKind
  label: string
  reason: string
  sourceName?: string
  sourceUrl?: string
  brandGrade?: BrandGrade
}

// Brand report cards, graded 2026-12-27 from the evidence log.
const TITAN_LLC = "1 year of labor, then parts only; a C rating at the Better Business Bureau; and a documented pattern of denied warranty claims and missing parts"
export const BRAND_GRADES: Record<string, BrandGrade> = {
  'Osaki':                { grade: 'D',  reason: TITAN_LLC, brandSlug: 'osaki' },
  'Titan':                { grade: 'D',  reason: TITAN_LLC, brandSlug: 'titan' },
  'AmaMedics':            { grade: 'D',  reason: TITAN_LLC, brandSlug: 'amamedics' },
  'Luraco':               { grade: 'A-', reason: "3 years of in-home labor on its own warranty and no complaint pattern", brandSlug: 'luraco' },
  'JPMedics':             { grade: 'B',  reason: "3 years of in-home parts and labor on its own warranty", brandSlug: 'jpmedics' },
  'Ogawa':                { grade: 'B',  reason: "3 years in-home on its Smart 3D and Master Drive lines, 1 year on its other lines", brandSlug: 'ogawa' },
  'Panasonic':            { grade: 'B',  reason: "3 years or 1,000 hours of parts and labor on current models, and owners reporting 10 years and more", brandSlug: 'panasonic' },
  'Inada':                { grade: 'B',  reason: "3 years of labor and 5 of parts as stated by retailers, and positive owner reports" },
  'Synca Wellness':       { grade: 'B-', reason: "3 years in-home on full-size chairs as stated by dealers, 1 year on the CirC", brandSlug: 'synca-wellness' },
  'OHCO':                 { grade: 'B-', reason: "3 years on-site as stated by the brand owner, though some dealer listings say 1 year of labor", brandSlug: 'ohco' },
  'Positive Posture':     { grade: 'B-', reason: "3 years on-site as stated by the brand owner, though some models list 1 year of labor", brandSlug: 'positive-posture' },
  'DCORE':                { grade: 'B-', reason: "3 years on-site as stated by the brand owner, though some dealer listings say 1 year of labor", brandSlug: 'dcore' },
  'Infinity':             { grade: 'C',  reason: "1 year of in-home labor, then parts only", brandSlug: 'infinity' },
  'Human Touch':          { grade: 'C',  reason: "1 year of labor on the Novo line", brandSlug: 'human-touch' },
  'Kyota':                { grade: 'C',  reason: "1 year of labor and 2 years of parts", brandSlug: 'kyota' },
  'Daiwa':                { grade: 'C-', reason: "1 year of labor, and owners reporting waits of 2 to 8 months for parts", brandSlug: 'daiwa' },
  'Kahuna':               { grade: 'C-', reason: "warranty terms published only by dealers, and void for second owners", brandSlug: 'kahuna' },
  'Medical Breakthrough': { grade: 'D',  reason: "warranty stated only by retailers, and repeated bad-service reports" },
  'Real Relax':           { grade: 'F',  reason: "a 1-year ship-in warranty with freight at the buyer's cost, an F at the Better Business Bureau, and chairs reported arriving used", brandSlug: 'real-relax' },
}

const LURACO_PDF = 'https://cdn.shopify.com/s/files/1/1509/5162/files/luraco_warranty.pdf'
const JPMEDICS_PDF = 'https://cdn.shopify.com/s/files/1/2444/6637/files/JPMEDICS_Warranty.pdf'

// Model-level verdicts. Every Buy cites where its warranty is documented.
const CHAIR_VERDICTS: Record<string, Omit<Verdict, 'label' | 'brandGrade'>> = {
  'luraco-i9-max-plus': { kind: 'buy', reason: "3 years of in-home parts and labor on Luraco's own warranty, then 2 more years of parts, and owners who report years of service", sourceName: "Luraco warranty", sourceUrl: LURACO_PDF },
  'luraco-i11-standard': { kind: 'buy', reason: "3 years of in-home service, 5 years of parts and 10 years on the leather, from a brand with no complaint pattern", sourceName: "product listing", sourceUrl: 'https://www.wishrockrelaxation.com/products/luraco-i11-standard-massage-chair' },
  'luraco-model-3-hybrid-sl-medical': { kind: 'buy', reason: "3 years of in-home service, 5 years of parts and 10 years on the leather, from a brand with no complaint pattern", sourceName: "product listing", sourceUrl: 'https://www.wishrockrelaxation.com/products/luraco-model-3-hybrid-sl-medical-massage-chair' },
  'jpmedics-kumo-4d': { kind: 'buy', reason: "3 years of in-home service, parts and labor on JPMedics' own warranty, extendable to 5", sourceName: "JPMedics warranty", sourceUrl: JPMEDICS_PDF },
  'jpmedics-kaze-duo': { kind: 'buy', reason: "3 years of in-home service, parts and labor on JPMedics' own warranty, extendable to 5", sourceName: "JPMedics warranty", sourceUrl: JPMEDICS_PDF },
  'positive-posture-brio-plus': { kind: 'buy', reason: "3 years of in-home parts and labor on its own listing, the longest labor cover we found at this price", sourceName: "product listing", sourceUrl: 'https://www.wishrockrelaxation.com/products/positive-posture-brio-massage-chair-1' },
  'synca-wellness-hisho': { kind: 'buy', reason: "3 years of in-home service, parts and frame on Synca's own product page, the longest labor cover we found at this price", sourceName: "Synca product page", sourceUrl: 'https://syncamassagechair.com/products/hisho' },
  'synca-wellness-jp3000': { kind: 'buy', reason: "5 years of in-home service, parts and frame on Synca's own product page", sourceName: "Synca product page", sourceUrl: 'https://syncamassagechair.com/products/jp3000' },
  'luraco-theater-sofy': { kind: 'buy', reason: "3 years of in-home service and 5 years of parts and frame for home use on Luraco's own warranty for the Sofy series, from a brand with no complaint pattern", sourceName: "Luraco warranty", sourceUrl: 'https://cdn.shopify.com/s/files/1/0111/0251/9396/files/5-YEAR_LIMITED_WARRANTY_INFORMATION-_LURACO_MA.pdf' },
  'positive-posture-brio-sport': { kind: 'buy', reason: "3 years of in-home parts and labor on its own listing", sourceName: "product listing", sourceUrl: 'https://www.wishrockrelaxation.com/products/positive-posture-brio-sport-massage-chair' },
}

const LABELS: Record<VerdictKind, string> = { buy: 'Buy', consider: 'Consider', avoid: 'Avoid' }

export function getVerdict(chair: Chair): Verdict {
  const brandGrade = BRAND_GRADES[chair.brand]
  const explicit = CHAIR_VERDICTS[chair.id]
  if (explicit) return { ...explicit, label: LABELS[explicit.kind], brandGrade }
  if (brandGrade && brandGrade.grade === 'F') {
    return { kind: 'avoid', label: LABELS.avoid, reason: chair.brand + " is graded F: " + brandGrade.reason + ".", brandGrade }
  }
  return {
    kind: 'consider',
    label: LABELS.consider,
    reason: "We have no model-level evidence for or against this chair yet, so the warranty and the brand's service record are the things to weigh.",
    brandGrade,
  }
}

const BAND_ORDER: PriceBandKey[] = ['entry', 'mid', 'upper-mid', 'premium', 'ultra-premium']

function isLive(c: Chair): boolean {
  return c.active !== false && c.mcfActive !== false
}

export interface TryInstead {
  chair: Chair
  sameBand: boolean
}

/** A Buy chair to suggest instead: same price band, else the closest Buy one band up. */
export function getTryInstead(chair: Chair): TryInstead | undefined {
  if (getVerdict(chair).kind === 'buy') return undefined
  const buys = CHAIRS.filter(c => c.id !== chair.id && isLive(c) && CHAIR_VERDICTS[c.id]?.kind === 'buy')
  const start = BAND_ORDER.indexOf(priceBand(chair).key)
  for (let i = start; i < BAND_ORDER.length; i++) {
    const inBand = buys.filter(c => priceBand(c).key === BAND_ORDER[i])
    if (inBand.length) {
      inBand.sort((a, b) => Math.abs(a.priceMin - chair.priceMin) - Math.abs(b.priceMin - chair.priceMin))
      return { chair: inBand[0], sameBand: i === start }
    }
  }
  return undefined
}
