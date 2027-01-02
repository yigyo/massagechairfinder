import type { Metadata } from 'next'
import CompareVerdicts from '@/components/CompareVerdicts'
import { affiliateUrlById } from '@/lib/chairs'
import Image from 'next/image'
import Link from 'next/link'
import { pageOpenGraph } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: "https://www.massagechairfinder.com/compare/amamedics-hilux-4d-vs-titan-pro-vigor-4d" },
  openGraph: pageOpenGraph("https://www.massagechairfinder.com/compare/amamedics-hilux-4d-vs-titan-pro-vigor-4d"),
  title: 'AmaMedics Hilux 4D vs Titan Pro-Vigor 4D: The SL-Track Decision',
  description: 'Both are SL-track 4D chairs with heated rollers. The Hilux sits a price tier below and fits buyers from 4\'11". The Vigor adds a space-saving design. Here is the full comparison.',
}

export default function HiluxVsVigorPage() {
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
              "name": "AmaMedics Hilux 4D vs Titan Pro-Vigor 4D: The SL-Track Decision",
              "item": "https://www.massagechairfinder.com/compare/amamedics-hilux-4d-vs-titan-pro-vigor-4d"
            }
          ]
        }) }}
      />

      <nav className="text-sm text-warm-gray mb-6">
        <Link href="/compare" className="hover:text-gold">Compare</Link>
        <span className="mx-2">/</span>
        <span>AmaMedics Hilux 4D vs Titan Pro-Vigor 4D</span>
      </nav>

      <h1 className="text-4xl font-serif mb-4">
        AmaMedics Hilux 4D vs Titan Pro-Vigor 4D: The SL-Track Decision
      </h1>

      <p className="text-warm-gray text-lg mb-8">
        Both chairs share the same core configuration: SL-track, 4D rollers, heated rollers
        (not just heated pads), two-stage zero gravity, and a weight capacity around 260 to
        270 lbs. The price-tier gap and a few specific feature differences are the whole
        decision. Here is what actually separates them.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/0727/1609/1700/files/amamedic-hilux-4d-black-901174.jpg"
              alt="AmaMedics Hilux 4D massage chair"
              width={400} height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">AmaMedics Hilux 4D</p>
          <p className="text-sm text-charcoal">$3,000-$4,999</p>
        </div>
        <div className="text-center">
          <div className="rounded-lg overflow-hidden bg-white border border-sand mb-3" style={{ aspectRatio: '4/3' }}>
            <Image
              src="https://cdn.shopify.com/s/files/1/0737/9625/6030/products/Vigor_Black_Perspective_1000x100_833e048a-3782-4c24-bda3-145b0593c8bd.jpg"
              alt="Titan Pro-Vigor 4D massage chair"
              width={400} height={300}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <p className="text-sm font-semibold text-navy">Titan Pro-Vigor 4D</p>
          <p className="text-sm text-charcoal">$5,000-$7,999</p>
        </div>
      </div>

      <CompareVerdicts ids={['amamedics-hilux-4d', 'titan-pro-vigor-4d']} />

      <div className="mb-10 rounded-lg p-5" style={{ background: 'rgba(209,128,62,0.06)', border: '1px solid rgba(209,128,62,0.25)' }}>
        <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: '#D1803E' }}>Quick verdict</p>
        <p className="text-charcoal">
          The <strong>Hilux 4D</strong> is the stronger value for most buyers. It delivers
          the same core 4D SL-track experience a price tier lower, has the wider height range
          (confirmed to 4&apos;11&quot;), and the higher weight capacity. The <strong>Titan
          Pro-Vigor 4D</strong> earns its premium for buyers with space constraints: the
          3.9-inch wall clearance is the tightest in the SL-track 4D tier and makes the
          difference in rooms where placement is tight.
        </p>
      </div>

      <h2 className="text-2xl font-serif mb-4">Specs Compared</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="text-left p-3 font-medium">Spec</th>
              <th className="text-left p-3 font-medium">AmaMedics Hilux 4D</th>
              <th className="text-left p-3 font-medium">Titan Pro-Vigor 4D</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Price band', '$3,000-$4,999', '$5,000-$7,999'],
              ['Track', 'SL-track', 'SL-track'],
              ['Roller', '4D', '4D'],
              ['Heated rollers', 'Yes', 'Yes'],
              ['Zero gravity', '2-stage', '2-stage'],
              ['Wall clearance', 'Standard', '3.9 inches'],
              ['Weight capacity', '270 lbs', '260 lbs'],
              ['Min height', `4'11"`, `5'0"`],
            ].map(([spec, a, b], i) => (
              <tr key={spec} className={i % 2 === 0 ? 'bg-white' : 'bg-sand'}>
                <td className="p-3 font-medium text-navy">{spec}</td>
                <td className="p-3">{a}</td>
                <td className="p-3">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-serif mb-3">Heated rollers: both do it, but the Hilux has the wider confirmation</h2>
      <p className="text-charcoal mb-6">
        Both chairs heat the rollers themselves, not just a lumbar pad. The distinction
        matters because heat that travels through the roller contact point penetrates
        target tissue directly rather than radiating from a surface. For buyers with
        chronic joint inflammation or back pain that responds well to heat therapy, this
        is the feature that places both chairs above most mid-range competition. The
        Hilux&apos;s heated roller system is more extensively documented in independent
        reviews and has stronger buyer feedback specifically on this feature.
      </p>

      <h2 className="text-2xl font-serif mb-3">The space-saving case for the Vigor</h2>
      <p className="text-charcoal mb-6">
        A 3.9-inch wall clearance is unusually tight for an SL-track 4D chair. Most
        SL-track chairs at this price tier need 12 to 18 inches from the wall to fully
        recline. The Vigor&apos;s space-saving mechanism slides the seat forward during
        recline rather than the backrest tilting backward, which is what keeps the
        wall clearance minimal. For buyers who want this chair in a bedroom, office,
        or any room where pushing furniture is not an option, the Vigor&apos;s placement
        flexibility is the reason to step up a price tier.
      </p>

      <h2 className="text-2xl font-serif mb-3">Height range: why it matters for the Hilux</h2>
      <p className="text-charcoal mb-6">
        The Hilux is confirmed from 4 feet 11 inches to 6 feet 7 inches, one of the
        wider confirmed ranges in the SL-track 4D tier. The Vigor starts at 5 feet 0
        inches. For buyers under 5 feet, the Hilux is the answer between these two.
        For buyers above 6 feet 2 inches, both chairs require checking the specific
        upper height confirmation.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <div className="card" style={{ borderTop: '3px solid #1C2331' }}>
          <h2 className="text-xl font-serif font-semibold text-navy mb-3">Choose the Hilux 4D if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>You want the best value in the SL-track 4D tier</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>You are under 5&apos;0&quot; or weigh over 260 lbs</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Heated roller performance is a primary criterion</span></li>
            <li className="flex items-baseline gap-2"><span className="text-navy">›</span><span>Room placement is not tightly constrained</span></li>
          </ul>
          <div className="mt-4">
            <a href={affiliateUrlById('amamedics-hilux-4d')} className="inline-block bg-navy text-white text-sm font-medium px-4 py-2 rounded transition-colors hover:opacity-90">Shop the Hilux 4D</a>
          </div>
        </div>
        <div className="card" style={{ borderTop: '3px solid #2E7D6F' }}>
          <h2 className="text-xl font-serif font-semibold text-teal mb-3">Choose the Pro-Vigor 4D if:</h2>
          <ul className="text-charcoal space-y-2 text-sm list-none p-0">
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>The chair needs to fit within 4 inches of a wall</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>You are placing the chair in a bedroom or tight space</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>You are 5&apos;0&quot; or taller and under 260 lbs</span></li>
            <li className="flex items-baseline gap-2"><span className="text-teal">›</span><span>The space-saving design justifies stepping up a price tier for your room</span></li>
          </ul>
          <div className="mt-4">
            <a href={affiliateUrlById('titan-pro-vigor-4d')} className="inline-block bg-teal text-white text-sm font-medium px-4 py-2 rounded transition-colors hover:opacity-90">Shop the Pro-Vigor 4D</a>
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
          <Link href="/chairs/amamedics-hilux-4d" className="text-bronze hover:text-gold">AmaMedics Hilux 4D full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/chairs/titan-pro-vigor-4d" className="text-bronze hover:text-gold">Titan Pro-Vigor 4D full review</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/brands/amamedics" className="text-bronze hover:text-gold">About AmaMedics</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/brands/titan" className="text-bronze hover:text-gold">About Titan</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/learn/track-types" className="text-bronze hover:text-gold">Track types explained</Link>
          <span className="text-warm-gray">|</span>
          <Link href="/compare" className="text-bronze hover:text-gold">All comparisons</Link>
        </div>
      </div>

</div>
  )
}
