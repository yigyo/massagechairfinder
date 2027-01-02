import Link from 'next/link'
import { CHAIRS } from '@/lib/chairs'
import { getVerdict } from '@/lib/verdicts'
import { VerdictPill } from '@/components/VerdictBadge'

/** Buy / Consider / Avoid for both chairs on a compare page, read from lib/verdicts.ts. */
export default function CompareVerdicts({ ids }: { ids: string[] }) {
  const chairs = ids.map(id => CHAIRS.find(c => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c && c.active)
  if (!chairs.length) return null
  return (
    <div className="mb-8 rounded-lg p-5 bg-white" style={{ border: '1px solid #E8E0D4' }}>
      <p className="text-xs font-medium uppercase tracking-wider mb-3 text-warm-gray">Our verdicts</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {chairs.map(c => {
          const v = getVerdict(c)
          return (
            <div key={c.id}>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Link href={'/chairs/' + c.id} className="font-serif font-semibold text-navy text-sm hover:text-bronze">{c.name}</Link>
                <VerdictPill chair={c} />
                {v.brandGrade && <span className="text-xs text-warm-gray">Brand grade {v.brandGrade.grade}</span>}
              </div>
              <p className="text-sm text-charcoal leading-relaxed">{v.reason}{/[.!?]$/.test(v.reason) ? '' : '.'}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
