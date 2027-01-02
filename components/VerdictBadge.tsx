import Link from 'next/link'
import { Chair, priceBand } from '@/lib/chairs'
import { getVerdict, getTryInstead, VerdictKind } from '@/lib/verdicts'
import PriceBadge from '@/components/PriceBadge'

const STYLE: Record<VerdictKind, { hex: string }> = {
  buy:      { hex: '#2E7D6F' },
  consider: { hex: '#B7791F' },
  avoid:    { hex: '#B3261E' },
}

/** Small Buy / Consider / Avoid pill for cards and lists. */
export function VerdictPill({ chair, className = '' }: { chair: Chair; className?: string }) {
  const v = getVerdict(chair)
  const { hex } = STYLE[v.kind]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${className}`}
      style={{ background: hex + '14', color: hex, border: `1px solid ${hex}55` }}
      title={v.reason}
    >
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '9999px', background: hex, display: 'inline-block' }} />
      {v.label}
    </span>
  )
}

/** Full verdict block for the chair page header: pill, one-line reason, evidence, and Try this instead. */
export default function VerdictBadge({ chair }: { chair: Chair }) {
  const v = getVerdict(chair)
  const { hex } = STYLE[v.kind]
  const alt = getTryInstead(chair)
  const g = v.brandGrade
  return (
    <div className="my-4 rounded-lg p-4" style={{ background: hex + '0D', border: `1px solid ${hex}40` }}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium uppercase tracking-wider text-warm-gray">Our verdict</span>
        <VerdictPill chair={chair} />
        {g && <span className="text-xs text-warm-gray">Brand service grade: <strong style={{ color: hex }}>{g.grade}</strong></span>}
      </div>
      <p className="text-sm text-charcoal leading-relaxed">{v.reason}{/[.!?]$/.test(v.reason) ? '' : '.'}</p>
      <details className="mt-2 text-sm text-charcoal">
        <summary className="cursor-pointer text-bronze font-medium">See the evidence</summary>
        <div className="mt-2 space-y-2 leading-relaxed">
          {v.sourceUrl && (
            <p>Warranty terms: <a href={v.sourceUrl} target="_blank" rel="nofollow noopener" className="underline hover:text-bronze">{v.sourceName}</a>.</p>
          )}
          {g && (
            <p>
              {chair.brand} is graded {g.grade} on what happens after the sale: {g.reason}.
              {g.brandSlug && (<> More on the <Link href={'/brands/' + g.brandSlug} className="underline hover:text-bronze">{chair.brand} brand page</Link>.</>)}
            </p>
          )}
          <p className="text-warm-gray">
            How we grade: a Buy needs a documented 3-year in-home labor warranty and no complaint pattern. An Avoid needs 3 or more separate reports of the same problem on that model, from at least 2 kinds of source, in the last 24 months. A verdict never changes because we earn a commission.
          </p>
        </div>
      </details>
      {alt && (
        <div className="mt-3 pt-3 border-t" style={{ borderColor: hex + '33' }}>
          <p className="text-xs font-medium uppercase tracking-wider text-warm-gray mb-1">Try this instead</p>
          {!alt.sameBand && (
            <p className="text-sm text-charcoal mb-2">We found no {priceBand(chair).range} chair with the warranty we look for. The closest one that has it:</p>
          )}
          <Link href={'/chairs/' + alt.chair.id} className="flex items-center justify-between gap-3 bg-white rounded-md p-3 border border-sand hover:border-bronze transition-colors">
            <span className="min-w-0">
              <span className="block font-serif font-semibold text-navy text-sm leading-snug">{alt.chair.name}</span>
              <span className="block text-xs text-warm-gray mt-0.5">{getVerdict(alt.chair).reason}</span>
            </span>
            <span className="shrink-0 flex flex-col items-end gap-1"><VerdictPill chair={alt.chair} /><PriceBadge chair={alt.chair} className="text-xs" /></span>
          </Link>
        </div>
      )}
    </div>
  )
}
