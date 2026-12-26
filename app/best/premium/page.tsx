import { MCF_CHAIRS , priceBand, resolveAffiliateUrl } from '@/lib/chairs'
import Link from 'next/link'
import type { Metadata } from 'next'
import { pageOpenGraph } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/best/premium" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/best/premium"),
  title: 'Best Premium Massage Chairs Over $5,000 (2026)',
  description: 'Above $5,000, massage chairs differentiate by roller sophistication, confirmed body fit range, and warranty coverage. Five chairs selected across the upper-mid, premium, and ultra-premium tiers for distinct use cases.',
}

const PICK_IDS = [
  'titan-pro-vigor-4d',
  'kyota-yugana-m780',
  'jpmedics-kumo-4d',
  'daiwa-legacy-4',
  'osaki-os-pro-maestro-le',
  'positive-posture-dualtech',
  'daiwa-black-panther-supreme-hybrid',
  'daiwa-pegasus-hybrid',
]

interface Editorial {
  label: string
  why: string
}

const EDITORIAL: Record<string, Editorial> = {
  'titan-pro-vigor-4d': {
    label: 'Best entry premium, SL-track 4D',
    why: "The Titan Pro-Vigor 4D is the entry point for SL-track 4D roller quality in this tier, sitting in the $5,000-$7,999 band. 4D rollers vary speed and depth within each stroke, a step beyond the fixed-depth 3D mechanisms in the mid-tier. Two-stage zero gravity, heated rollers, calf and foot massage, full-body stretch, space-saving 3.9-inch wall clearance, body scanning. Confirmed 5'0\" to 6'2\", 260 lbs. For buyers who want 4D roller quality and full-spine coverage without crossing into the upper bands, this is where the premium catalog starts.",
  },
  'kyota-yugana-m780': {
    label: 'Best space-saving 4D under $8,000',
    why: "The Yugana M780 pairs a 49-inch L-track with 4D rollers and TrueFit body scanning, and it reclines within 2 inches of a wall, one of the tightest footprints in the $5,000-$7,999 band. Confirmed for 4'8\" to 6'2\" with a 300 lb capacity. Zero gravity, heat, and calf and foot coverage are all confirmed. For a premium buyer who needs the chair to fit a real room rather than a showroom, this is the pick.",
  },
  'jpmedics-kumo-4d': {
    label: 'Best for lower body focus, made in Japan',
    why: "The Kumo 4D is an L-track chair with 4D rollers, made in Japan, confirmed at 320 lbs. For buyers whose primary pain is in the lower back, glutes, and hamstrings, an L-track with 4D roller depth delivers more focused coverage of that zone than a longer SL-track at the same price. Made in Japan typically correlates with stricter manufacturing tolerances at this tier. Up to 6'3\".",
  },
  'daiwa-legacy-4': {
    label: 'Best for tall buyers who need L-track',
    why: "The Legacy 4 has a 49-inch L-track confirmed from 4'8\" to 6'6\", space-saving 3.25-inch wall clearance, two-stage zero gravity, and body scanning. For buyers taller than 6'3\" who need a well-confirmed body fit, this is the chair in this price range. 3D rollers, 300 lbs.",
  },
  'osaki-os-pro-maestro-le': {
    label: 'Best premium SL-track with body scanning',
    why: "The Maestro LE delivers SL-track, 4D rollers, and body scanning in the $8,000-$11,999 band. Space-saving 5-inch wall clearance. Body scanning positions the roller precisely at the cervical vertebrae before each session, which matters more at 4D speeds where roller placement errors are amplified. For buyers who want 4D coverage accuracy across the full spine, this is the pick. 260 lb capacity, confirmed 5'2\" to 6'1\".",
  },
  'positive-posture-dualtech': {
    label: 'Two mechanisms at once, 3 inches from the wall',
    why: "The Positive Posture DualTech runs two massage mechanisms together on a 46-inch SL-track: a 4D roller on the neck, upper back and lumbar while a second mechanism works the glutes, so the whole back is treated at once rather than in turn. It sits in the $5,000-$7,999 band with zero gravity, body scan, lower back and calf heat, foot rollers and a stretch program, and it reclines within 3 inches of a wall. Confirmed for 5'0\" to 6'4\" and 265 lbs. For a premium buyer who wants full-back coverage without waiting for one roller to travel the track, this is the pick.",
  },
  'daiwa-black-panther-supreme-hybrid': {
    label: 'Widest confirmed fit range in catalog, HybriFlex SL-track',
    why: "The Black Panther Supreme Hybrid is confirmed for 4 foot 8 inches to 6 foot 6 inches at 300 lbs, the broadest verified body range of any chair in this catalog at any price. The HybriFlex track is an SL-track variant engineered to extend glute coverage further than a standard SL-track while maintaining full neck reach. 3D rollers, heat, stretch, zero gravity, foot rollers. In the $12,000 and up tier, this is the pick for buyers who have been denied fit confidence on other expensive chairs because of height or weight. It is also the ceiling of this catalog in terms of confirmed reach.",
  },
  'daiwa-pegasus-hybrid': {
    label: 'Extended SL-track, 8-roller simultaneous contact',
    why: "The Pegasus Hybrid uses an extended SL-track and deploys 8 rollers simultaneously, meaning the chair contacts twice the surface area per pass compared to a standard 4-roller mechanism. For buyers whose primary complaint is that massage chairs cover too little of the back per stroke, this is the mechanical answer. 3D rollers, heat, stretch, zero gravity, foot and calf rollers. Confirmed 4 foot 8 inches to 6 foot 1 inch, 265 lbs.",
  },
}

interface Faq {
  q: string
  a: string
}

const FAQS: Faq[] = [
  {
    q: "What actually differentiates massage chairs above $5,000?",
    a: "Above $5,000, the category differentiates primarily by roller sophistication, body fit confirmation, and build longevity rather than track coverage. Most premium chairs are SL-track, L-track, or Flex-track, and all include zero gravity. The questions worth asking at this tier are which roller mechanism, how well-confirmed the body fit is, and what the warranty actually covers.",
  },
  {
    q: "What is the difference between 3D and 4D rollers?",
    a: "3D rollers adjust depth. 4D rollers add variable speed and rhythm on top of depth adjustment. Beyond 4D, claims of 5D or AI-driven rollers are mostly marketing language rather than a distinct roller mechanism.",
  },
  {
    q: "Is L-track or SL-track better for lower back and glute pain at the premium tier?",
    a: "An L-track chair in the $8,000 to $11,999 band with 4D rollers often delivers more nuanced glute and hamstring massage than an SL-track chair at the same price, because the L-track mechanism can focus more of its design budget on the lower body zone. If your primary pain is lower back and glutes with minimal upper-back involvement, L-track is worth considering even in the premium tier.",
  },
  {
    q: "What warranty coverage should I expect on a premium massage chair?",
    a: "Most premium chairs carry 3 to 5 years on parts and labor. Anything shorter at this price point is worth asking the retailer about directly before you buy.",
  },
]

function fmtFt(inches: number): string {
  const ft = Math.floor(inches / 12)
  const inPart = inches % 12
  return inPart === 0 ? `${ft}'0"` : `${ft}'${inPart}"`
}

export default function BestPremiumPage() {
  const picks = PICK_IDS
    .map(id => MCF_CHAIRS.find(c => c.id === id))
    .filter(Boolean) as typeof MCF_CHAIRS

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.massagechairfinder.com/" },
      { "@type": "ListItem", position: 2, name: "Best chairs by use case", item: "https://www.massagechairfinder.com/best" },
      { "@type": "ListItem", position: 3, name: "Best Premium Massage Chairs", item: "https://www.massagechairfinder.com/best/premium" },
    ],
  }

  return (
    <div className="section">

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="mb-4">
        <Link href="/best" className="text-bronze hover:text-gold text-sm">
          &larr; Best chairs by use case
        </Link>
      </div>

      <h1 className="text-4xl font-serif mb-4">Best Premium Massage Chairs ($5,000 and above)</h1>
      <p className="text-lg text-charcoal max-w-2xl mb-3">
        Above $5,000, the massage chair category differentiates primarily by roller sophistication, body fit confirmation, and build longevity rather than track coverage. Most premium chairs are SL-track, L-track, or Flex-track, and all include zero gravity. The meaningful questions at this tier are which roller mechanism, how well-confirmed is the body fit, and what the warranty actually covers.
      </p>
      <p className="text-warm-gray text-sm mb-10 max-w-2xl">
        Updated May 2026. For the highest-tier chairs above $10,000, see the full{' '}
        <Link href="/chairs" className="text-bronze hover:text-gold transition-colors">chair catalog</Link>.
      </p>

      <div className="mb-10 max-w-2xl flex flex-col sm:flex-row sm:items-center gap-3 rounded-lg px-5 py-4" style={{ background: '#F5F1EB', border: '1px solid #E8DFD3' }}>
        <p className="text-sm text-charcoal flex-1">
          Want a shortlist for your body, room, and budget? The Chair Finder takes about 3 minutes.
        </p>
        <Link href="/finder?src=best-top" className="btn-primary text-sm text-center whitespace-nowrap">
          Find My Chair
        </Link>
      </div>

      <div className="bg-sand rounded-xl p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-serif font-semibold text-navy mb-3">How to evaluate premium chairs</h2>
        <p className="text-charcoal leading-relaxed mb-3">
          At this price tier, three things are worth checking before committing. First, confirmed body fit: is the height and weight range from the retailer&apos;s own specification sheet, or just a general claim? Chairs confirmed from retailer data are noted below. Second, roller dimension: 3D rollers adjust depth; 4D rollers add variable speed and rhythm. Beyond 4D, claims of &quot;5D&quot; or &quot;AI-driven&quot; rollers are mostly marketing. Third, warranty: most premium chairs carry 3 to 5 years on parts and labor. Anything shorter at this price is worth asking about.
        </p>
        <p className="text-charcoal leading-relaxed">
          One distinction buyers often miss: L-track and SL-track chairs perform differently for lower-body coverage at equivalent price points. An L-track chair in the $8,000-$11,999 band with 4D rollers often delivers more nuanced glute and hamstring massage than an SL-track chair at the same price, because the L-track mechanism can focus more of its design budget on the lower body zone. If your primary pain is lower back and glutes with minimal upper-back involvement, L-track is worth considering even in the premium tier.
        </p>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-serif font-semibold text-navy mb-5">Quick comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-sand">
                <th className="text-left py-3 pl-4 pr-5 font-semibold text-charcoal whitespace-nowrap">Chair</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Price</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Track</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Roller</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Zero Gravity</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Height Range</th>
                <th className="text-left py-3 font-semibold text-charcoal whitespace-nowrap">Weight Cap</th>
              </tr>
            </thead>
            <tbody>
              {picks.map((chair, i) => {
                const heightRange = chair.heightMinIn && chair.heightMaxIn
                  ? `${fmtFt(chair.heightMinIn)} – ${fmtFt(chair.heightMaxIn)}`
                  : chair.heightMaxIn
                  ? `Up to ${fmtFt(chair.heightMaxIn)}`
                  : 'Not confirmed'
                const zgLabel = chair.zeroGravityStages
                  ? `${chair.zeroGravityStages}-stage`
                  : chair.zeroGravity
                  ? 'Yes'
                  : 'No'
                return (
                  <tr key={chair.id} className={i % 2 === 0 ? 'bg-white' : 'bg-sand/40'}>
                    <td className="py-3 pl-4 pr-5">
                      <Link href={`/chairs/${chair.id}`} className="text-navy hover:text-gold font-medium transition-colors">
                        {chair.name}
                      </Link>
                    </td>
                    <td className="py-3 pr-5 text-charcoal">
                      {priceBand(chair).range}
                    </td>
                    <td className="py-3 pr-5 text-charcoal">{chair.track}-Track</td>
                    <td className="py-3 pr-5 text-charcoal">{chair.roller}</td>
                    <td className="py-3 pr-5 text-charcoal">{zgLabel}</td>
                    <td className="py-3 pr-5 text-charcoal">{heightRange}</td>
                    <td className="py-3 text-charcoal">
                      {chair.weightCapacityLbs ? `${chair.weightCapacityLbs} lbs` : 'Not confirmed'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <h2 className="text-2xl font-serif font-semibold text-navy mb-8">The picks</h2>
      <div className="space-y-8 mb-14">
        {picks.map((chair, i) => {
          const editorial = EDITORIAL[chair.id]
          const priceLabel = priceBand(chair).range
          const heightRange = chair.heightMinIn && chair.heightMaxIn
            ? `${fmtFt(chair.heightMinIn)} – ${fmtFt(chair.heightMaxIn)}`
            : chair.heightMaxIn
            ? `Up to ${fmtFt(chair.heightMaxIn)}`
            : null
          return (
            <div key={chair.id} className="card">
              <div className="flex flex-wrap items-baseline gap-3 mb-3">
                <span className="text-xs font-semibold text-teal uppercase tracking-wide">
                  {i + 1}. {editorial?.label}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                {(chair.goodwinImageUrl || chair.imageUrl) && (
                  <div className="flex-shrink-0 w-full sm:w-36 h-36 bg-white border border-sand rounded-lg overflow-hidden">
                    <img src={chair.goodwinImageUrl || chair.imageUrl} alt={chair.name} className="w-full h-full object-contain p-2" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-serif font-semibold text-navy mb-1">
                    <Link href={`/chairs/${chair.id}`} className="hover:text-gold transition-colors">{chair.name}</Link>
                  </h3>
                  <p className="text-charcoal font-semibold text-sm mb-3">{priceLabel}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {chair.track && chair.track !== 'vibration' && (
                      <span className="border border-navy text-navy text-xs font-medium px-3 py-1 rounded-full">{chair.track}-Track</span>
                    )}
                    {chair.roller && (
                      <span className="border border-teal text-teal text-xs font-medium px-3 py-1 rounded-full">{chair.roller}</span>
                    )}
                    {chair.zeroGravity && (
                      <span className="border border-teal text-teal text-xs font-medium px-3 py-1 rounded-full">
                        {chair.zeroGravityStages ? `ZG ${chair.zeroGravityStages}-stage` : 'Zero Gravity'}
                      </span>
                    )}
                    {chair.aiScanning && (
                      <span className="border border-teal text-teal text-xs font-medium px-3 py-1 rounded-full">Body Scan</span>
                    )}
                    {chair.heat && (
                      <span className="border border-teal text-teal text-xs font-medium px-3 py-1 rounded-full">Heat</span>
                    )}
                    {chair.spaceSaving && (
                      <span className="border border-teal text-teal text-xs font-medium px-3 py-1 rounded-full">Space-Saving</span>
                    )}
                  </div>
                  <p className="text-charcoal text-base leading-relaxed mb-4">{editorial?.why}</p>
                  {chair.reviewRating && (
                    <p className="text-sm text-warm-gray mb-3">
                      <span className="text-gold">{"\u2605".repeat(Math.round(chair.reviewRating))}</span>
                      {" "}{chair.reviewRating.toFixed(1)}
                      {chair.reviewCount ? " · " + chair.reviewCount.toLocaleString() + " reviews" : ""}
                      {chair.reviewSource ? " at " + chair.reviewSource : ""}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 mb-4">
                    {heightRange && <span className="text-xs text-warm-gray">Height: {heightRange}</span>}
                    {chair.weightCapacityLbs ? <span className="text-xs text-warm-gray">Capacity: {chair.weightCapacityLbs} lbs</span> : null}
                    {chair.trackLengthIn ? <span className="text-xs text-warm-gray">Track: {chair.trackLengthIn}&quot;</span> : null}
                    {chair.wallClearanceIn ? <span className="text-xs text-warm-gray">Wall clearance: {chair.wallClearanceIn}&quot;</span> : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {resolveAffiliateUrl(chair) && (
                      <a href={resolveAffiliateUrl(chair)} target="_blank" rel="sponsored noopener"
                         className="border border-gold text-gold hover:bg-gold hover:text-white text-sm font-semibold px-5 py-2 rounded transition-colors">
                        Shop this chair
                      </a>
                    )}
                    <Link href={`/chairs/${chair.id}`} className="text-sm text-bronze hover:text-gold transition-colors">Full review</Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-white border border-sand rounded-xl p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-serif font-semibold text-navy mb-3">How to narrow from here</h2>
        <p className="text-charcoal leading-relaxed mb-3">
          If full-spine coverage matters (neck through glutes), the Titan Pro-Vigor 4D in the $5,000-$7,999 band is the entry point, and the Maestro LE in the $8,000-$11,999 band adds body scanning accuracy at the higher end. If lower back and glute focus is the priority, the Kumo 4D&apos;s L-track 4D combination is more targeted.
        </p>
        <p className="text-charcoal leading-relaxed mb-3">
          If you are above 6&apos;3&quot; and in the premium tier, the Daiwa Legacy 4 is confirmed to 6&apos;6&quot; and the Black Panther Supreme Hybrid to 6&apos;6&quot; as well. Both are the right options for tall buyers at this tier.
        </p>
        <p className="text-charcoal leading-relaxed">
          The{' '}
          <Link href="/learn/how-to-buy" className="text-bronze hover:text-gold transition-colors">step-by-step guide</Link>{' '}
          covers how to assess warranty quality and what to look for in retailer service policies. The{' '}
          <Link href="/finder" className="text-bronze hover:text-gold transition-colors">chair finder</Link>{' '}
          surfaces premium options when budget allows and filters by pain pattern and body fit.
        </p>
      </div>

      <div className="mb-12 max-w-2xl">
        <h2 className="text-2xl font-serif font-semibold text-navy mb-5">Frequently asked questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.q} className="bg-white border border-sand rounded-lg p-5">
              <summary className="font-serif font-semibold text-navy cursor-pointer">{faq.q}</summary>
              <p className="text-charcoal leading-relaxed mt-3">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="bg-sand rounded-xl p-6 text-center max-w-lg">
        <p className="text-charcoal font-medium mb-1">Not sure which of these fits your situation?</p>
        <p className="text-warm-gray text-sm mb-4">Answer a few questions about your pain, body, and space. The finder narrows to the right chair.</p>
        <Link href="/finder" className="btn-primary inline-block">Find My Chair</Link>
      </div>

    </div>
  )
}
