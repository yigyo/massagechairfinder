import type { Metadata } from 'next'
import Link from 'next/link'
import { pageOpenGraph } from '@/lib/seo'
import { COMPARISONS } from '@/lib/compare-index'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/compare" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/compare"),
  title: "Compare Massage Chairs Head to Head (2026): Same Tier, Same Use Case",
  description: "Head to head comparisons of the most cross-shopped massage chairs. Same price tier, same use case, so you can see which one actually fits your body, your room, and your budget.",
}


export default function ComparePage() {
  return (
    <div className="section" style={{ maxWidth: '860px' }}>
      <h1 className="text-4xl font-serif mb-3">Compare Massage Chairs</h1>
      <p className="text-warm-gray mb-10 max-w-2xl">
        Buyers in the same price tier often narrow down to two or three chairs and get stuck.
        These comparisons are built for that moment. Each one covers the specs that actually
        matter for the decision, who each chair fits, and a direct recommendation.
      </p>

      <div className="grid grid-cols-1 gap-4">
        {COMPARISONS.map(c => (
          <Link
            key={c.slug}
            href={`/compare/${c.slug}`}
            className="card hover:shadow-md transition-shadow group block"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg font-serif font-semibold text-navy group-hover:text-gold transition-colors">
                {c.chairA} <span className="text-gold">vs</span> {c.chairB}
              </h3>
              <span className="shrink-0 bg-navy text-white text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap">
                {c.tier}
              </span>
            </div>
            <p className="text-warm-gray text-sm">{c.summary}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-sand text-sm text-warm-gray">
        <p>
          Not sure which chair tier to be comparing? Use the{" "}
          <Link href="/finder" className="text-bronze hover:text-gold">chair finder</Link> to
          narrow your options by pain profile, budget, and body fit first.
        </p>
      </div>
    </div>
  )
}
