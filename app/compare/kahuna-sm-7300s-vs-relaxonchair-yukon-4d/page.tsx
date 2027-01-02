import type { Metadata } from 'next'
import CompareVerdicts from '@/components/CompareVerdicts'
import { affiliateUrlById } from '@/lib/chairs'
import Link from 'next/link'
import Image from 'next/image'
import { pageOpenGraph } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/compare/kahuna-sm-7300s-vs-relaxonchair-yukon-4d" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/compare/kahuna-sm-7300s-vs-relaxonchair-yukon-4d"),
  title: "Kahuna SM-7300S vs Relax On Chair YUKON-4D",
  description: 'The Kahuna SM-7300S uses a 6-roller 2D system with three-stage zero gravity and full heat coverage in the upper-mid tier. The YUKON-4D delivers 4D precision at the lower price of the two. Here is the full comparison.',
}

export default function ComparePage() {
  return (
    <div className="section" style={{ maxWidth: '900px' }}>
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
              "name": "Kahuna SM-7300S vs Relax On Chair YUKON-4D",
              "item": "https://www.massagechairfinder.com/compare/kahuna-sm-7300s-vs-relaxonchair-yukon-4d"
            }
          ]
        }) }}
      />

      <nav className="text-sm text-warm-gray mb-6">
        <Link href="/" className="hover:text-gold">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/compare" className="hover:text-gold">Compare</Link>
        <span className="mx-2">/</span>
        <span>SM-7300S vs YUKON-4D</span>
      </nav>

      <h1 className="text-4xl font-serif mb-3">Kahuna SM-7300S vs Relax On Chair YUKON-4D</h1>
      <p className="text-warm-gray mb-8 max-w-2xl">
        These chairs are closely priced, both in the upper-mid tier ($5,000-$7,999). The Kahuna SM-7300S is built around a 6-roller system, three-stage zero gravity, and heat that extends to the lumbar, calves, and feet. The YUKON-4D is built around a 4D roller with precision pressure control. The choice is fundamentally about whether roller technology or heat and decompression coverage matters more.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/1509/5162/products/Black-min_5.jpg?v=1721661626"
              alt="Kahuna SM-7300S massage chair"
              width={400}
              height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">Kahuna SM-7300S</p>
          <p className="text-sm text-charcoal">$5,000-$7,999</p>
        </div>
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/2261/7893/products/relaxonchair-yukon-4d-massage-chair-main-210319.jpg"
              alt="Relax On Chair YUKON-4D massage chair"
              width={400}
              height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">Relax On Chair YUKON-4D</p>
          <p className="text-sm text-charcoal">$5,000-$7,999</p>
        </div>
      </div>

      <CompareVerdicts ids={['kahuna-sm-7300s', 'relaxonchair-yukon-4d']} />

      <div className="mb-10 rounded-lg p-5" style={{ background: 'rgba(209,128,62,0.06)', border: '1px solid rgba(209,128,62,0.25)' }}>
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: '#D1803E' }}>Quick verdict</p>
        <p className="mb-3">
          For buyers who want the deepest zero gravity decompression, the most heat coverage (lumbar, calf, and feet), and a thorough multi-roller massage at a familiar price from a well-known brand, the Kahuna SM-7300S is the right call. It is a more traditional approach to massage chair design executed at a high level.
        </p>
        <p>
          For buyers who want 4D roller precision and the ability to fine-tune pressure by zone and session, the YUKON-4D delivers that at the lower price of the two. Its 4D system provides session-by-session depth control that the SM-7300S cannot match with its 2D roller.
        </p>
      </div>

      <h2 className="text-2xl font-serif font-semibold mb-4">Specs Compared</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="text-left p-3">Specification</th>
              <th className="text-left p-3">Kahuna SM-7300S</th>
              <th className="text-left p-3">YUKON-4D</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Price band', '$5,000-$7,999', '$5,000-$7,999'],
              ['Track', 'SL-track', 'SL-track'],
              ['Roller', '2D (6-roller system)', '4D'],
              ['Zero Gravity', '3 stages', 'Yes'],
              ['Heat Coverage', 'Lumbar + calf + feet', 'Lumbar'],
              ['Stretch Programs', 'Yes', 'Not specified'],
              ['Body Scanning', 'Yes', 'Not specified'],
              ['Foot Rollers', 'Yes', 'Not specified'],
              ['Roller Depth Control', 'Fixed (2D)', 'Variable (4D)'],
            ].map(([spec, a, b], i) => (
              <tr key={spec} className={i % 2 === 0 ? 'bg-linen' : 'bg-white'}>
                <td className="p-3 font-medium">{spec}</td>
                <td className="p-3">{a}</td>
                <td className="p-3">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-serif font-semibold mb-4">The 6-Roller System vs 4D Single Roller</h2>
      <p className="mb-4">
        The Kahuna SM-7300S uses a 6-roller system that adds supplemental rollers to the primary pair, increasing contact area across the back. This approach produces a broader coverage pattern and a massage that feels more encompassing across the full back width. The tradeoff is that 2D rollers do not control protrusion depth, so the pressure is more uniform across sessions.
      </p>
      <p className="mb-8">
        The YUKON-4D uses a single 4D roller mechanism that controls depth, speed, and rhythm independently. This produces less coverage width but more precision. For buyers whose pain is concentrated in a specific spinal region, the 4D precision allows them to work that area more thoroughly. For buyers who want full-back coverage in a single pass, the SM-7300S is more natural.
      </p>

      <h2 className="text-2xl font-serif font-semibold mb-4">Three-Stage Zero Gravity and Full Heat</h2>
      <p className="mb-8">
        The SM-7300S includes three-stage zero gravity, which allows a deeper recline than the standard two-stage system. At maximum recline, spinal decompression is more complete. Combined with heat that extends to the calves and feet, the SM-7300S provides more thorough circulatory support during a session. For buyers with poor lower-limb circulation or who want maximum spinal decompression, these two features are meaningful advantages over the YUKON-4D.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <div className="card" style={{ borderTop: '3px solid #1C2331' }}>
          <h2 className="text-xl font-serif font-semibold text-navy mb-3">Choose the Kahuna SM-7300S if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Heat in the calves and feet matters for your circulation or arthritis</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Three-stage zero gravity decompression is a priority</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>You prefer broad back coverage over precision pressure tuning</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Stretch programs and body scanning are important to you</span></li>
          </ul>
          <div className="mt-4">
            <a href={affiliateUrlById('kahuna-sm-7300s')} className="inline-block bg-navy text-white text-sm font-medium px-4 py-2 rounded transition-colors hover:opacity-90">Shop the SM-7300S</a>
          </div>
        </div>
        <div className="card" style={{ borderTop: '3px solid #2E7D6F' }}>
          <h2 className="text-xl font-serif font-semibold text-teal mb-3">Choose the YUKON-4D if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>4D roller precision and session-by-session depth control matter</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>You want the lower price while staying in the SL-track tier</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>Your pain is concentrated in a specific spinal region</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>Lumbar heat is sufficient and calf/foot heat is not a priority</span></li>
          </ul>
          <div className="mt-4">
            <a href={affiliateUrlById('relaxonchair-yukon-4d')} className="inline-block bg-teal text-white text-sm font-medium px-4 py-2 rounded transition-colors hover:opacity-90">Shop the YUKON-4D</a>
          </div>
        </div>
      </div>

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
          <Link href="/chairs/kahuna-sm-7300s" className="text-bronze hover:text-gold">Kahuna SM-7300S full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/chairs/relaxonchair-yukon-4d" className="text-bronze hover:text-gold">Relax On Chair YUKON-4D full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/brands/kahuna" className="text-bronze hover:text-gold">About Kahuna</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/brands/relax-on-chair" className="text-bronze hover:text-gold">About Relax On Chair</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/learn/track-types" className="text-bronze hover:text-gold">Track types explained</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/compare" className="text-bronze hover:text-gold">All comparisons</Link>
        </div>
      </div>

</div>
  )
}
