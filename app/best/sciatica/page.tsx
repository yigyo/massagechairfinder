import { MCF_CHAIRS , priceBand, resolveAffiliateUrl } from '@/lib/chairs'
import Link from 'next/link'
import type { Metadata } from 'next'
import { pageOpenGraph } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/best/sciatica" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/best/sciatica"),
  title: "Best Massage Chairs for Sciatica (2026): 5 L/SL-Track Picks",
  description: "Sciatica relief needs rollers that reach the glutes, so all five picks run an L-track or SL-track, from the Under $3,000 band up. Verified track and fit data.",
}

const PICK_IDS = [
  'synca-wellness-circ-3',
  'kyota-genki-m380',
  'jpmedics-kumo-4d',
  'ergotec-et-180-pluto',
  'kahuna-dios-7300',
]

interface Editorial {
  label: string
  why: string
}

const EDITORIAL: Record<string, Editorial> = {
  'synca-wellness-circ-3': {
    label: 'Best entry option',
    why: 'The CirC 3 is the lowest-priced full-length SL-track chair in stock, sitting in the Under $3,000 band. Its 47-inch track covers the full spine and extends under the glutes, the essential requirement for sciatic relief, with 2D rollers, zero gravity, heat, and foot rollers. A 300-lb weight capacity gives it more headroom than most entry chairs. For buyers who want SL-track coverage at the bottom of the entry band, this is the straightforward pick.',
  },
  'kyota-genki-m380': {
    label: 'Best for heavier and taller builds',
    why: "The Genki M380 is confirmed for buyers up to 6'5\" and 330 lbs, the highest weight capacity in this tier with a Plus Size Confirmed designation. L-track covers the glutes and thighs where sciatic compression typically originates. Its price has moved between the entry and upper-mid bands with retailer promotions through 2026, so check the current band badge; the case for it is the confirmed fit at any of those prices. For buyers whose dimensions exceed what the CirC 3 can verify, this is the pick.",
  },
  'jpmedics-kumo-4d': {
    label: 'Premium pick',
    why: 'The Kumo 4D uses an L-track rather than SL-track, but its under-seat extension reaches deeper into the thigh than most SL-track designs. For buyers whose sciatica pain extends into the hamstrings, that extra lower-body reach can matter more than upper-back coverage. The 4D roller mechanism varies speed and depth within each stroke, producing a more nuanced glute and lumbar massage than fixed-depth rollers. Made in Japan, 320 lb capacity.',
  },
  'ergotec-et-180-pluto': {
    label: 'Best 3D L-track in the entry band',
    why: "The Ergotec ET-180 Pluto is an L-track chair with 3D rollers, heat, stretch, and foot massage in the Under $3,000 band. For sciatica buyers, the L-track covers the glutes and thighs where sciatic compression originates. The 3D roller mechanism allows pressure depth adjustment, which matters for buyers who are sensitive to deep-tissue work and want to increase intensity gradually. 320-lb weight capacity. No zero gravity on this model, which is the main tradeoff versus the SL-track chairs above.",
  },
  'kahuna-dios-7300': {
    label: 'Dual-track SL roller, coverage into glutes and hips',
    why: "Sciatica pain often originates at the piriformis and gluteal muscles, not just the lumbar. The Dios-7300 addresses this with a 7D dual-track SL roller that extends coverage through the full lumbar, sacrum, and into the glutes simultaneously from two independent roller assemblies. Heat to the lumbar and legs, zero gravity, foot and calf rollers, AI body scanning. For buyers whose sciatica is worst in the glutes or down the hamstring, the SL extension combined with the dual-roller system gives more targeted coverage than a standard 4D SL-track at this price. In the $8,000-$11,999 band via Wish Rock Relaxation.",
  },
}

interface Faq {
  q: string
  a: string
}

const FAQS: Faq[] = [
  {
    q: "What is the best massage chair for sciatica?",
    a: "It depends on budget and where the pain concentrates. The Synca Wellness CirC 3 is the strongest entry-level SL-track pick under $3,000. The JPMedics Kumo 4D reaches deepest into the hamstring for sciatica that extends past the glutes. For buyers over 300 lbs, the Kyota Genki M380 confirms fit up to 330 lbs. All five picks on this page use an L-track or SL-track roller, the minimum requirement for sciatic relief.",
  },
  {
    q: "Can a massage chair help sciatica pain?",
    a: "A massage chair can ease the muscle tension that often triggers or worsens sciatic pain, particularly tightness in the piriformis and glutes where the sciatic nerve runs. It is not a substitute for medical treatment of a herniated disc or nerve compression, but repeated pressure on the glutes and lumbar can reduce the muscular component of the pain.",
  },
  {
    q: "Does an S-track massage chair help with sciatica?",
    a: "No. S-track rollers stop at the lower lumbar and never reach the glutes or piriformis, where sciatic compression typically originates. An L-track or SL-track chair is required to address sciatica directly.",
  },
  {
    q: "Is zero gravity recline important for sciatica relief?",
    a: "Yes. Reclining into zero gravity shifts body weight forward and off the lumbar discs and sacral joints, so the roller reaches the decompressed spine more effectively than in an upright seated position. Four of the five chairs on this page include zero gravity; the Ergotec ET-180 Pluto does not, which is its main tradeoff.",
  },
]


function fmtFt(inches: number): string {
  const ft = Math.floor(inches / 12)
  const inPart = inches % 12
  return inPart === 0 ? `${ft}'0"` : `${ft}'${inPart}"`
}

export default function BestSciaticaPage() {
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
      { "@type": "ListItem", position: 3, name: "Best Massage Chairs for Sciatica", item: "https://www.massagechairfinder.com/best/sciatica" },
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

      <h1 className="text-4xl font-serif mb-4">Best Massage Chairs for Sciatica</h1>
      <p className="text-lg text-charcoal max-w-2xl mb-3">
        Sciatica pain originates in the lumbar spine and radiates through the sciatic nerve into the glutes, back of the thighs, and sometimes the feet. A massage chair addresses sciatica when it can reach the glutes and sacral area directly. That requires an L-track or SL-track roller mechanism. Chairs with an S-track roller stop at the lower lumbar and cannot reach the area where sciatic compression typically originates.
      </p>
      <p className="text-warm-gray text-sm mb-10 max-w-2xl">
        Updated May 2026. All four chairs below are L-track or SL-track, with verified height and weight compatibility ranges where available.
      </p>

      <div className="bg-sand rounded-xl p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-serif font-semibold text-navy mb-3">
          Why track type is the primary filter for sciatica
        </h2>
        <p className="text-charcoal leading-relaxed mb-3">
          The sciatic nerve exits the lumbar spine and runs beneath the piriformis muscle in the glutes. Tension in the piriformis, or inflammation at the sacral level, is a common trigger for sciatic pain. Massage chairs that reach the glutes apply direct, repeated pressure to the muscles involved. S-track chairs stop at the lumbar and cannot access this area at all.
        </p>
        <p className="text-charcoal leading-relaxed mb-3">
          Between L-track and SL-track, the difference is upper-back coverage. L-track chairs extend well under the glutes and into the thighs, but some L-track designs reduce upper-shoulder reach to accommodate the longer lower extension. SL-track chairs maintain full spine coverage from the neck through the lumbar and into the glutes. For buyers with pain across both the upper back and the lower body, SL-track is the better fit. For buyers whose primary concern is the glutes and lower back only, L-track chairs can be equally effective and sometimes more affordable at equivalent roller quality.
        </p>
        <p className="text-charcoal leading-relaxed">
          Zero gravity positioning amplifies the effect. When the chair reclines into zero gravity, body weight distributes forward, reducing compression on the lumbar discs and sacral joints. The roller reaches the decompressed spine more effectively than in an upright seated position. All four chairs below include zero gravity.
        </p>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-serif font-semibold text-navy mb-5">Quick comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-sand">
                <th className="text-left py-3 pl-4 pr-5 font-semibold text-charcoal whitespace-nowrap">Chair</th>
                <th className="text-left py-3 pr-5 font-semibold text-charcoal whitespace-nowrap">Price band</th>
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
          The right chair depends on your height, weight, and where the pain actually concentrates. If your sciatica primarily involves the glutes and upper hamstrings with little upper-back involvement, the JPMedics Kumo 4D&apos;s L-track extension may outperform an SL-track chair for your specific situation. If you also have significant neck or upper-back tension, SL-track is the stronger choice.
        </p>
        <p className="text-charcoal leading-relaxed mb-3">
          Weight capacity matters more for sciatica buyers than many realize. A chair operating near its weight limit often delivers less effective massage because the roller mechanism cannot achieve full depth. If your weight is within 30 lbs of a chair&apos;s listed capacity, consider the next tier up. The Genki M380 at 330 lbs is the right pick for buyers who need more headroom.
        </p>
        <p className="text-charcoal leading-relaxed">
          The{' '}
          <Link href="/learn/track-types" className="text-bronze hover:text-gold transition-colors">
            track types guide
          </Link>{' '}
          covers the S, L, and SL-track decision in detail. The{' '}
          <Link href="/learn/how-to-buy" className="text-bronze hover:text-gold transition-colors">
            step-by-step guide
          </Link>{' '}
          walks through every decision in sequence, including how to match roller pressure to your sensitivity level. The{' '}
          <Link href="/finder" className="text-bronze hover:text-gold transition-colors">
            chair finder
          </Link>{' '}
          takes about three minutes.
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
        <p className="text-warm-gray text-sm mb-4">
          Answer a few questions about your pain, body, and space. The finder narrows to the right chair.
        </p>
        <Link href="/finder" className="btn-primary inline-block">
          Find My Chair
        </Link>
      </div>

    </div>
  )
}
