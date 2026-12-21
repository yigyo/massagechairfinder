// lib/site-search.ts
// Site search for the nav autocomplete and the /search page (replaced Algolia 2026-12-20).
// Built from live data at request time, so it can never drift from the catalog the way
// the Algolia index did: chairs.ts (active, mcfActive, in stock), local-articles.ts,
// local-brands.ts, the /best pages and the canonical compare index.
// Prices are shown as bands only. No em dashes.

import { CHAIRS, Chair, priceBand } from './chairs'
import { LOCAL_ARTICLES } from './local-articles'
import { LOCAL_BRANDS } from './local-brands'
import { COMPARISONS } from './compare-index'

export type SiteHitType = 'best' | 'chair' | 'article' | 'brand' | 'compare'

export interface SiteHit {
  objectID: string
  type: SiteHitType
  title: string
  subtitle?: string
  href: string
  typeRank: number
  _highlightResult?: { title?: { value: string }; subtitle?: { value: string } }
}

// ── /best pages. Titles match each page's H1. Keywords are what buyers type. ─────
// A new /best page needs one line here to be searchable.
const BEST_PAGES: { slug: string; title: string; keywords: string }[] = [
  { slug: 'sciatica', title: 'Best Massage Chairs for Sciatica', keywords: 'sciatica sciatic nerve hip pain glute glutes piriformis leg pain buttock' },
  { slug: 'lower-back-pain', title: 'Best Massage Chairs for Lower Back Pain', keywords: 'lower back pain lumbar back ache backache sacrum' },
  { slug: 'neck-shoulders', title: 'Best Massage Chairs for Neck and Shoulder Pain', keywords: 'neck shoulder shoulders upper back trapezius stiff neck' },
  { slug: 'small-spaces', title: 'Best Small and Compact Massage Chairs', keywords: 'small space spaces compact apartment wall clearance wall hugger tight room condo space saving' },
  { slug: 'under-2000', title: 'Best Massage Chairs Under $2,000', keywords: 'under 2000 budget cheap cheapest affordable inexpensive entry level low cost 1000 1500 2000' },
  { slug: 'under-3000', title: 'Best Massage Chairs Under $3,000', keywords: 'under 3000 budget affordable value 2500 3000' },
  { slug: 'under-5000', title: 'Best Massage Chairs Under $5,000', keywords: 'under 5000 4000 5000 mid range midrange' },
  { slug: '3000-to-5000', title: 'Best Massage Chairs $3,000 to $5,000', keywords: '3000 to 5000 3000 5000 3500 4000 4500 mid range midrange' },
  { slug: 'under-10000', title: 'Best Massage Chairs Under $10,000', keywords: 'under 10000 6000 7000 8000 9000 10000' },
  { slug: 'premium', title: 'Best Premium Massage Chairs ($5,000 and above)', keywords: 'premium luxury high end top of the line expensive flagship 5000' },
  { slug: 'tall-people', title: 'Best Massage Chairs for Tall People', keywords: 'tall height 6 foot 6ft long torso big and tall' },
  { slug: 'heavy-duty', title: 'Best Heavy-Duty Massage Chairs', keywords: 'heavy duty plus size big large weight capacity 300 lbs pounds bariatric overweight big and tall' },
  { slug: 'petite-buyers', title: 'Best Massage Chairs for Petite Buyers', keywords: 'petite short small person 5 foot under 5 women woman' },
  { slug: 'seniors', title: 'Best Massage Chairs for Seniors', keywords: 'seniors senior elderly older adults retired aging parents' },
  { slug: 'arthritis', title: 'Best Massage Chairs for Arthritis', keywords: 'arthritis joint pain joints stiffness osteoarthritis' },
  { slug: 'athlete-recovery', title: 'Best Massage Chairs for Sports Recovery', keywords: 'athlete athletes sports recovery workout muscle soreness gym training' },
  { slug: 'office-workers', title: 'Best Massage Chairs for Office Workers', keywords: 'office workers desk job sitting work from home posture' },
  { slug: 'stress-relief', title: 'Best Massage Chairs for Stress Relief', keywords: 'stress relief anxiety relax relaxation calm' },
  { slug: 'sleep', title: 'Best Massage Chairs for Sleep', keywords: 'sleep insomnia bedtime' },
  { slug: 'senior-living-facilities', title: 'Best Massage Chairs for Senior Living Facilities', keywords: 'senior living assisted living nursing home facility facilities commercial' },
  { slug: 'gyms-wellness-centers', title: 'Best Massage Chairs for Gyms and Wellness Centers', keywords: 'gym gyms wellness center centers spa commercial business' },
  { slug: 'hotels-hospitality', title: 'Best Massage Chairs for Hotels and Hospitality', keywords: 'hotel hotels hospitality lobby commercial business' },
]

// Words that carry no meaning in a massage chair search. Dropped unless the whole
// query is made of them ("massage chair" still finds things).
const STOP = new Set(('a an the for with and or of to in on at by my me i im is are be can do does ' +
  'what which who how why when should best top good great massage massages chair chairs ' +
  'review reviews 2025 2026 vs versus near buy buying get').split(' '))

// Query words that mean something else in our content. Each maps to extra words
// that also count as a match for it.
const SYNONYMS: Record<string, string[]> = {
  cheap: ['budget', 'affordable'], cheapest: ['budget', 'affordable'], inexpensive: ['budget', 'affordable'],
  affordable: ['budget'], budget: ['affordable'],
  elderly: ['seniors', 'senior'], older: ['seniors', 'senior'], senior: ['seniors'], seniors: ['senior'],
  short: ['petite'], small: ['compact', 'petite'], compact: ['small'],
  big: ['heavy', 'tall', 'plus'], heavy: ['plus'], overweight: ['heavy', 'plus'], fat: ['heavy', 'plus'],
  lumbar: ['lower', 'back'], backache: ['back', 'pain'],
  japan: ['japanese'], japanese: ['japan'], usa: ['american'], american: ['usa'],
  fix: ['repair'], broken: ['repair', 'breaks'], break: ['breaks', 'repair'],
  shipping: ['delivery'], delivered: ['delivery'], guarantee: ['warranty'],
  comparison: ['compare', 'vs'], compared: ['compare'], versus: ['vs'],
  zerogravity: ['zero', 'gravity'], zg: ['zero', 'gravity'],
  sltrack: ['sl'], ltrack: ['l'], strack: ['s'],
  used: ['refurbished', 'secondhand'], secondhand: ['used', 'refurbished'],
  insomnia: ['sleep'], anxiety: ['stress'],
}

// Same word, different form: counts as an exact match, not a weaker synonym.
const SAME: Record<string, string[]> = {
  japan: ['japanese'], japanese: ['japan'], usa: ['american', 'america'], american: ['usa'],
  senior: ['seniors'], seniors: ['senior'], compare: ['comparison', 'compared'], comparison: ['compare'],
  shoulder: ['shoulders'], shoulders: ['shoulder'], athlete: ['athletes', 'sports'], sport: ['sports'],
  gym: ['gyms'], hotel: ['hotels'], worker: ['workers'], space: ['spaces'],
}

// ── Text helpers ─────────────────────────────────────────────────────────────
function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/(\d),(\d{3})/g, '$1$2')          // 3,000 -> 3000
    .replace(/\b(\d+)k\b/g, (_, n) => n + '000') // 3k -> 3000
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
function words(s: string): string[] { return norm(s).split(' ').filter(Boolean) }
function stripHtml(h: string): string { return h.replace(/<[^>]+>/g, ' ') }

function lev(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i; let best = row[0]
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j]
      row[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, row[j], row[j - 1])
      prev = tmp; if (row[j] < best) best = row[j]
    }
    if (best > max) return max + 1
  }
  return row[b.length]
}

// A field prepared once: its words and a compact (no spaces) form for model codes
// like "jp970" vs "JP-970" or "og6400" vs "OG-6400".
interface Field { words: string[]; set: Set<string>; compact: string; weight: number }
function field(text: string, weight: number): Field {
  const w = words(text)
  return { words: w, set: new Set(w), compact: w.join(''), weight }
}

// How well one query word matches one field: 1 exact, 0.85 prefix (typing in
// progress), 0.75 inside a model code, 0.6 one or two typos. 0 = no match.
function wordMatch(q: string, f: Field, isLast: boolean): number {
  if (f.set.has(q)) return 1
  if (q.length >= 2 && (isLast || q.length >= 4)) {
    for (const w of f.words) if (w.startsWith(q)) return 0.85
  }
  if (q.length >= 3 && /\d/.test(q) && f.compact.includes(q)) return 0.75
  if (q.length >= 4) {
    const max = q.length >= 8 ? 2 : 1
    for (const w of f.words) {
      if (w.length >= 4 && w[0] === q[0] && lev(q, w, max) <= max) return 0.6
    }
  }
  return 0
}

interface Doc {
  hit: SiteHit
  fields: Field[]           // ordered by weight, highest first
  titleNorm: string
  prior: number             // small type preference
  bodyOnly?: Field          // long article text, used only as a weak tie-breaker
}

// ── Build the documents (cheap; cached per server instance) ─────────────────
let DOCS: Doc[] | null = null
function docs(): Doc[] {
  if (DOCS) return DOCS
  const out: Doc[] = []

  BEST_PAGES.forEach((p, idx) => {
    out.push({
      hit: { objectID: 'best-' + p.slug, type: 'best', title: p.title, subtitle: 'Best picks', href: '/best/' + p.slug, typeRank: 1 },
      fields: [field(p.title, 10), field(p.keywords, 9)],
      titleNorm: norm(p.title), prior: 4 - idx * 0.01,
    })
  })

  for (const b of LOCAL_BRANDS) {
    out.push({
      hit: { objectID: 'brand-' + b.slug, type: 'brand', title: b.name, subtitle: 'Brand overview', href: '/brands/' + b.slug, typeRank: 4 },
      fields: [field(b.name + ' ' + b.slug.replace(/-/g, ' '), 12), field(b.tagline, 2)],
      titleNorm: norm(b.name), prior: 1,
    })
  }

  for (const c of CHAIRS) {
    if (!c.active || c.mcfActive === false || c.inStock === false) continue
    out.push({
      hit: { objectID: 'chair-' + c.id, type: 'chair', title: c.name, subtitle: c.brand + ' · ' + priceBand(c).range, href: '/chairs/' + c.id, typeRank: 2 },
      fields: [field(c.name, 10), field(c.brand, 7), field(chairFeatures(c), 4)],
      // Chairs with a live buy relationship win ties (same rule the finder uses).
      titleNorm: norm(c.name), prior: c.goodwinStatus === 'affiliate' ? 2.5 : 2,
    })
  }

  for (const cmp of COMPARISONS) {
    const title = cmp.chairA + ' vs ' + cmp.chairB
    out.push({
      hit: { objectID: 'compare-' + cmp.slug, type: 'compare', title, subtitle: 'Comparison · ' + cmp.tier, href: '/compare/' + cmp.slug, typeRank: 5 },
      fields: [field(title + ' compare comparison vs', 9)],
      titleNorm: norm(title), prior: 0,
    })
  }

  for (const a of LOCAL_ARTICLES) {
    const ex = a.excerpt.length > 110 ? a.excerpt.slice(0, 107).replace(/\s+\S*$/, '') + '...' : a.excerpt
    out.push({
      hit: { objectID: 'article-' + a.slug, type: 'article', title: a.title, subtitle: ex, href: '/learn/' + a.slug, typeRank: 3 },
      fields: [field(a.title, 10), field(a.slug.replace(/-/g, ' '), 8), field(a.excerpt, 3)],
      bodyOnly: field(stripHtml(a.body).slice(0, 6000), 1),
      titleNorm: norm(a.title), prior: 1,
    })
  }

  DOCS = out
  return out
}

function chairFeatures(c: Chair): string {
  const f: string[] = []
  if (c.track) f.push(c.track + ' track', c.track + 'track')
  if (c.roller) f.push(c.roller, c.roller + ' rollers')
  if (c.zeroGravity) f.push('zero gravity')
  if (c.heat) f.push('heat heated')
  if (c.spaceSaving) f.push('space saving wall hugger compact')
  if (c.petiteConfirmed) f.push('petite short')
  if (c.tallConfirmed) f.push('tall')
  if (c.plusSizeConfirmed) f.push('heavy duty plus size big')
  if (c.madeInUSA) f.push('made in usa american')
  if (c.stretch) f.push('stretch')
  if (c.liftAssist) f.push('lift assist')
  f.push(priceBand(c).range)
  return f.join(' ')
}

// ── Scoring ──────────────────────────────────────────────────────────────────
function scoreDoc(d: Doc, qWords: string[], qNorm: string, rawNorm: string): { score: number; covered: number } {
  let score = 0, covered = 0
  qWords.forEach((q, i) => {
    const isLast = i === qWords.length - 1
    const same = SAME[q] || []
    const alts = [q, ...same, ...(SYNONYMS[q] || [])]
    let best = 0
    for (const f of d.fields) {
      for (let k = 0; k < alts.length; k++) {
        const m = wordMatch(alts[k], f, isLast && k === 0) * (k <= same.length ? 1 : 0.8)
        if (m * f.weight > best) best = m * f.weight
      }
    }
    if (best === 0 && d.bodyOnly && q.length >= 4) {
      if (d.bodyOnly.set.has(q)) best = 0.5
    }
    if (best > 0) { covered++; score += best }
  })
  // Whole query in the title, or the title starting with it, is the strongest signal.
  if (rawNorm.length >= 3 && rawNorm !== qNorm) {
    const t = d.titleNorm.replace(/ s /g, ' ')
    if (t === rawNorm || d.titleNorm === rawNorm) score += 25
    else if (d.titleNorm.startsWith(rawNorm)) score += 14
  }
  if (qNorm.length >= 3) {
    if (d.titleNorm === qNorm) score += 25
    else if (d.titleNorm.startsWith(qNorm)) score += 14
    else if ((' ' + d.titleNorm + ' ').includes(' ' + qNorm)) score += 8
  }
  return { score: score + d.prior, covered }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
// Wrap the words that matched in <em>, the same markup the result lists already style.
function highlight(text: string, qWords: string[]): string {
  return escapeHtml(text).replace(/[A-Za-z0-9][A-Za-z0-9'-]*/g, tok => {
    const t = norm(tok).replace(/ /g, '')
    const hit = qWords.some(q => t === q || (q.length >= 2 && t.startsWith(q)))
    return hit ? '<em>' + tok + '</em>' : tok
  })
}

/** Search the site. limit 8 for the autocomplete, more for the results page. */
export function siteSearch(raw: string, limit = 8): SiteHit[] {
  const all = words(raw)
  if (all.length === 0) return []
  let qWords = all.filter(w => !STOP.has(w))
  if (qWords.length === 0) {
    // "massage chair", "best massage chair": no specific need yet, so show the
    // curated best-of pages in their editorial order.
    return docs().filter(d => d.hit.type === 'best').slice(0, limit).map(d => ({ ...d.hit }))
  }
  qWords = Array.from(new Set(qWords)).slice(0, 8)
  const qNorm = qWords.join(' ')
  const rawNorm = all.join(' ')

  const scored: { d: Doc; score: number; covered: number }[] = []
  for (const d of docs()) {
    const { score, covered } = scoreDoc(d, qWords, qNorm, rawNorm)
    if (covered > 0) scored.push({ d, score, covered })
  }

  // Every meaningful word must match. If nothing matches them all (a model we no
  // longer list, a word we never use), fall back to the best partial matches so the
  // searcher still lands somewhere useful, such as the brand page.
  let pool = scored.filter(s => s.covered === qWords.length)
  if (pool.length === 0 && qWords.length >= 2) {
    const need = Math.max(1, qWords.length - Math.floor(qWords.length / 2))
    pool = scored.filter(s => s.covered >= need)
  }

  // A query that names a brand ("osaki", "osaki 4d") puts the brand's chairs first
  // and the brand page at the top.
  const brandHit = LOCAL_BRANDS.find(b => qWords.some(q => norm(b.name).split(' ').includes(q) || b.slug === q))
  if (brandHit) {
    const bn = norm(brandHit.name)
    for (const s of pool) {
      if (s.d.hit.type === 'brand' && s.d.titleNorm === bn) s.score += 30
      else if (s.d.hit.type === 'chair' && s.d.hit.subtitle && norm(s.d.hit.subtitle).startsWith(bn)) s.score += 6
    }
  }

  if (brandHit && !pool.some(s => s.d.hit.objectID === 'brand-' + brandHit.slug)) {
    const b = scored.find(s => s.d.hit.objectID === 'brand-' + brandHit.slug)
    if (b) { b.score += 30; pool.push(b) }
  }

  pool.sort((a, b) => b.score - a.score || a.d.hit.typeRank - b.d.hit.typeRank || a.d.hit.title.localeCompare(b.d.hit.title))

  // Drop the weak tail: anything under a quarter of the top score is noise.
  const top = pool[0]?.score ?? 0
  pool = pool.filter(s => s.score >= top * 0.25)

  // Keep the dropdown varied: at most 5 of any one type in the first 8.
  const picked: SiteHit[] = []
  const perType: Record<string, number> = {}
  const overflow: SiteHit[] = []
  for (const s of pool) {
    const t = s.d.hit.type
    const hit: SiteHit = { ...s.d.hit, _highlightResult: { title: { value: highlight(s.d.hit.title, qWords) }, subtitle: { value: escapeHtml(s.d.hit.subtitle || '') } } }
    if (picked.length < 8 && (perType[t] || 0) >= 5) { overflow.push(hit); continue }
    perType[t] = (perType[t] || 0) + 1
    picked.push(hit)
  }
  return [...picked, ...overflow].slice(0, limit)
}
