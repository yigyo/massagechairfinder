import type { Metadata } from 'next'
import CompareVerdicts from '@/components/CompareVerdicts'
import Image from 'next/image'
import Link from 'next/link'
import { pageOpenGraph } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/compare/infinity-dynasty-4d-vs-infinity-genesis-max-4d" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/compare/infinity-dynasty-4d-vs-infinity-genesis-max-4d"),
  title: "Infinity Dynasty 4D vs Genesis Max 4D, Which Is Right for You?",
  description: 'The Infinity Dynasty 4D and Genesis Max 4D share the same L-track and 4D roller, but after a 2026-11-15 Black Friday price drop the Dynasty is now the far cheaper, mid-tier pick while the Genesis Max remains in the premium tier. The Genesis Max adds confirmed stretch programs; the Dynasty has confirmed petite and plus-size fit data.',
}

export default function DynastyVsGenesisMaxPage() {
  return (
    <div className="section" style={{ maxWidth: '860px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.massagechairfinder.com"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Compare",
              "item": "https://www.massagechairfinder.com/compare"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Infinity Dynasty 4D vs Genesis Max 4D, Which Is Right for You?",
              "item": "https://www.massagechairfinder.com/compare/infinity-dynasty-4d-vs-infinity-genesis-max-4d"
            }
          ]
        }) }}
      />


      <nav className="text-sm text-warm-gray mb-6">
        <Link href="/compare" className="hover:text-gold">Compare</Link>
        <span className="mx-2">/</span>
        <span>Dynasty 4D vs Genesis Max 4D</span>
      </nav>

      <h1 className="text-4xl font-serif mb-4">
        Infinity Dynasty 4D vs Genesis Max 4D: Which Is Right for You?
      </h1>

      <p className="text-warm-gray text-lg mb-8">
        Both chairs come from Infinity and both use a 49-inch L-track with a 4D roller. On paper
        they look nearly identical, and after a 2026-09 price change they now sit in the same
        premium tier ($8,000-$11,999). The Dynasty dropped to the mid tier ($3,000-$4,999) on a 2026-11-15 Black Friday promo and is now by far the cheaper of the two, though expect this to revert after Black Friday; recheck pricing before relying on this comparison.
        The Dynasty still carries confirmed petite and plus-size fit data the Genesis Max does not
        publish. Which one fits your situation is the question this page answers.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/0661/9758/5995/files/infinity-dynasty-4d-massage-chair.webp?v=1776836197"
              alt="Infinity Dynasty 4D massage chair"
              width={400}
              height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">Infinity Dynasty 4D</p>
          <p className="text-sm text-charcoal">$8,000-$11,999</p>
        </div>
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/0661/9758/5995/files/infinity-genesis-max-4d-massage-chair.webp?v=1776836198"
              alt="Infinity Genesis Max 4D massage chair"
              width={400}
              height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">Infinity Genesis Max 4D</p>
          <p className="text-sm text-charcoal">$8,000-$11,999</p>
        </div>
      </div>

      <CompareVerdicts ids={['infinity-dynasty-4d', 'infinity-genesis-max']} />

      <div className="mb-10 rounded-lg p-5" style={{ background: 'rgba(209,128,62,0.06)', border: '1px solid rgba(209,128,62,0.25)' }}>
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: '#D1803E' }}>Quick verdict</p>
        <p className="text-charcoal">
          For most buyers, the <strong>Genesis Max</strong> is now the stronger value. It costs less
          than the Dynasty and adds confirmed stretch programs, which the Dynasty does not have. The{' '}
          <strong>Dynasty</strong> earns its higher price for one specific reason: confirmed petite
          (from 5'0") and plus-size (to 300 lbs) fit data that Infinity has not published for the
          Genesis Max. If body fit certainty at either end of the range is central to your decision,
          the Dynasty is worth the premium.
        </p>
      </div>

      <h2 className="text-2xl font-serif mb-4">Specs Compared</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="text-left p-3 font-medium">Spec</th>
              <th className="text-left p-3 font-medium">Infinity Dynasty 4D</th>
              <th className="text-left p-3 font-medium">Infinity Genesis Max 4D</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Price band', '$3,000-$4,999', '$8,000-$11,999'],
              ['Track type', 'L-track', 'L-track'],
              ['Track length', '49 inches', '49 inches'],
              ['Roller type', '4D', '4D'],
              ['Height range', '60 to 72 inches', 'Not published'],
              ['Weight capacity', '300 lbs', 'Not published'],
              ['Zero gravity', 'Yes', 'Yes'],
              ['Space saving', 'Yes (2" from wall)', 'Yes (2" from wall)'],
              ['Heat therapy', 'Yes', 'Yes'],
              ['Foot and calf', 'Yes', 'Yes'],
              ['Stretch programs', 'Not confirmed', 'Yes'],
              ["Petite confirmed", "Yes (from 5'0\")", "Not confirmed"],
              ['Plus-size confirmed', 'Yes (to 300 lbs)', 'Not confirmed'],
            ].map(([spec, a, b], i) => (
              <tr key={spec} className={i % 2 === 0 ? 'bg-linen' : 'bg-white'}>
                <td className="p-3 text-charcoal font-medium">{spec}</td>
                <td className="p-3 text-charcoal">{a}</td>
                <td className="p-3 text-charcoal">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-serif mb-4">Where these chairs actually differ</h2>

      <h3 className="text-xl font-serif mb-2 text-navy">Where the price difference comes from</h3>
      <p className="text-charcoal mb-4">
        Infinity has not published a full spec sheet for the Genesis Max that independently
        confirms body fit ranges, so direct comparison is limited by available data. What
        is confirmed: both chairs use the same 49-inch L-track, the same 4D roller mechanism,
        the same 2-inch wall clearance, and the same core feature set of zero gravity, heat,
        foot massage, and calf massage. The Genesis Max adds confirmed stretch programs and
        costs less; the Dynasty adds confirmed sizing data for petite buyers and buyers over
        280 lbs, and costs more.
      </p>
      <p className="text-charcoal mb-6">
        For a buyer in the 5 feet 4 inches to 6 feet range, at a typical weight, both chairs
        deliver the same L-track 4D experience. The Genesis Max does so at a lower price and
        adds stretch programs, which makes it the default value pick for most buyers. The
        Dynasty only pulls ahead if you specifically need its confirmed petite or plus-size
        fit data.
      </p>

      <h3 className="text-xl font-serif mb-2 text-navy">Petite and plus-size fit</h3>
      <p className="text-charcoal mb-6">
        The Dynasty is the only chair between these two with a confirmed minimum height.
        Infinity has verified it fits buyers from 5 feet 0 inches, which is rare at this
        price point. It is also confirmed for buyers up to 300 lbs. The Genesis Max does
        not have published height minimums or weight limits from Infinity, which means
        buyers with non-standard body dimensions are taking on uncertainty. If fit certainty
        matters to you, that alone is worth the premium the Dynasty now carries.
      </p>

      <h3 className="text-xl font-serif mb-2 text-navy">Stretch programs</h3>
      <p className="text-charcoal mb-6">
        The Genesis Max confirms stretch programs. The Dynasty does not, which is one of the
        trade-offs for its higher price. Stretch programs extend the legs against resistance
        to lengthen the hip flexors and decompress the lumbar spine. Buyers with sciatica,
        tight hip flexors, or recurring lower back tension use stretch programs consistently.
        If stretch is part of how you plan to use the chair, the Genesis Max has the edge here
        as well as on price.
      </p>

      <h3 className="text-xl font-serif mb-2 text-navy">Same core massage experience</h3>
      <p className="text-charcoal mb-6">
        On the things that most define the quality of a massage chair, these two chairs are
        equivalent. The 49-inch L-track from neck to glutes, the 4D roller with full depth
        variation, zero gravity, heat, and foot and calf massage are all shared. The difference
        is in the edge cases: body fit extremes and stretch programs. For a buyer squarely
        in the typical size range who wants stretch programs at the lower price, the Genesis
        Max is the stronger value purchase.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <div className="card" style={{ borderTop: '3px solid #1C2331' }}>
          <h2 className="text-xl font-serif font-semibold text-navy mb-3">Choose the Dynasty if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>You are under 5 feet 2 inches and need verified petite fit. The Dynasty confirms from 5 feet 0 inches.</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>You are over 280 lbs and want confirmed weight clearance. The Dynasty is verified to 300 lbs.</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Body fit certainty matters more to you than price or stretch programs. The Dynasty is the only one of the two with confirmed fit data, and costs more for it.</span></li>
          </ul>
          <div className="mt-4">
            <a href="https://www.wishrockrelaxation.com/products/infinity-dynasty-4d-massage-chair?aff=47" target="_blank" rel="noopener noreferrer"
              className="inline-block bg-navy text-white text-sm font-medium px-4 py-2 rounded hover:bg-opacity-90 transition-colors">
              Shop the Dynasty 4D
            </a>
          </div>
        </div>
        <div className="card" style={{ borderTop: '3px solid #2E7D6F' }}>
          <h2 className="text-xl font-serif font-semibold text-teal mb-3">Choose the Genesis Max if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>Stretch programs matter to you. The Genesis Max confirms them; the Dynasty does not.</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>You are in the typical size range (roughly 5 feet 4 inches to 6 feet, under 280 lbs) and do not need the confirmed petite or plus-size fit the Dynasty offers.</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>You want the lower price. The Genesis Max now costs less than the Dynasty for the same core L-track 4D experience, plus confirmed stretch.</span></li>
          </ul>
          <div className="mt-4">
            <a href="https://massagechairstore.com/infinity-genesis-max/" target="_blank" rel="noopener noreferrer"
              className="inline-block bg-teal text-white text-sm font-medium px-4 py-2 rounded hover:bg-opacity-90 transition-colors">
              Shop the Genesis Max 4D
            </a>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-serif mb-3">Bottom line</h2>
      <p className="text-charcoal mb-8">
        The Genesis Max is the right starting point for most buyers comparing these two chairs.
        It delivers the same core Infinity L-track 4D massage at a lower price and adds confirmed
        stretch programs. The Dynasty costs more and earns it in one situation: you need confirmed
        petite or plus-size fit data, which Infinity has not published for the Genesis Max. For
        buyers at either end of the size range, the Dynasty remains the safer pick, but for most
        people the Genesis Max is now the smarter purchase.
      </p>
      <div className="rounded-lg p-6 mb-10" style={{ background: '#F5F1EB', border: '1px solid #E8DFD3' }}>
        <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: '#2E7D6F' }}>Chair Finder</p>
        <h2 className="text-xl font-serif text-navy mb-2">Not sure which is right for you?</h2>
        <p className="text-charcoal text-sm mb-4">
          Answer a few questions about your body, pain profile, and budget. The Chair Finder
          surfaces the chairs most likely to work for your specific situation.
        </p>
        <Link href="/finder" className="inline-block text-white text-sm font-medium px-5 py-2.5 rounded transition-colors" style={{ background: '#D1803E' }}>
          Open the Chair Finder
        </Link>
      </div>

      <div className="border-t border-sand pt-8">
        <h3 className="text-lg font-serif mb-3 text-navy">Learn more</h3>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link href="/chairs/infinity-dynasty-4d" className="text-bronze hover:text-gold">Dynasty 4D full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/chairs/infinity-genesis-max" className="text-bronze hover:text-gold">Genesis Max 4D full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/brands/infinity" className="text-bronze hover:text-gold">About Infinity</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/learn/track-types" className="text-bronze hover:text-gold">L-track explained</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/learn/roller-dimensions" className="text-bronze hover:text-gold">4D rollers explained</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/best/premium" className="text-bronze hover:text-gold">Best premium chairs</Link>
        </div>
      </div>

    </div>
  )
}
