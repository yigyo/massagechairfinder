import { CHAIRS, Chair, priceBand, priceTier, resolveAffiliateUrl } from '@/lib/chairs'
import PriceBadge from '@/components/PriceBadge'
import VerdictBadge from '@/components/VerdictBadge'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { pageOpenGraph } from '@/lib/seo'
import { bestDirectoriesFor } from '@/lib/best-membership'

// ─── STATIC PARAMS ───────────────────────────────────────────────────────────

export function generateStaticParams() {
  return CHAIRS
    .filter(c => c.active || (c.alternativeIds && c.alternativeIds.length > 0))
    .map(c => ({ slug: c.id }))
}

// ─── METADATA ────────────────────────────────────────────────────────────────

// Most entries in chairs.ts carry the model name only ("Osaki OS-Champ"); a
// minority already carry the category ("Daiwa Legacy 4 Massage Chair"). Search
// demand is overwhelmingly for "[model] massage chair", so titles, H1s and
// Product schema use the category-qualified form, added only when it is absent.
function categoryName(name: string): string {
  return /massage chair/i.test(name) ? name : `${name} Massage Chair`
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const chair = CHAIRS.find(c => c.id === params.slug)
  if (!chair) return {}
  const trackLabel = chair.track === 'SL' ? 'SL-track' : chair.track === 'L' ? 'L-track' : chair.track === 'S' ? 'S-track' : ''
  const parts = [trackLabel, chair.roller].filter(Boolean).join(', ')
  const discontinued = !chair.active ? ' (Discontinued)' : ''
  const fullName = categoryName(chair.name)
  const descBase = `${fullName}${discontinued} review: ${parts ? parts + ', ' : ''}${priceBand(chair).range}. Who it fits, full specs, body fit, and our verdict.`
  const descLong = `${descBase} Compare it with similar chairs first.`
  const desc = descLong.length <= 160 ? descLong : descBase
  const titleBase = `${fullName} Review${discontinued}`
  const titleHooked = `${titleBase}, Is It Right for You?`
  // Feature-qualified brand+model queries are a large, low-competition slice of this
  // category. "osaki os-champ zero gravity massage chair" runs 880/mo at competition
  // 0.03 with ranking pages carrying under one referring domain, and the plain
  // "osaki os-champ massage chair" term does 6,600/mo at competition 0.07. The title
  // only ever carried the plain model name, so the qualified variants had nothing to
  // match. Append the qualifier when the chair genuinely has the feature and it fits.
  // Word order matters: the query is "osaki os-champ ZERO GRAVITY massage chair", so the
  // qualifier goes before "Massage Chair", not after it. Skipped when the model name
  // already contains "massage chair", where there is no clean insertion point.
  const qualifier = chair.zeroGravity ? 'Zero Gravity' : chair.heat ? 'Heated' : ''
  const titleQualified = qualifier && !/massage chair/i.test(chair.name)
    ? `${chair.name} ${qualifier} Massage Chair Review${discontinued}`
    : ''
  const titleGenerated = titleQualified && titleQualified.length <= 62
    ? titleQualified
    : (titleHooked.length <= 62 ? titleHooked : titleBase)
  // A small number of pages have a documented zero-click mismatch (W-007):
  // ranking on page 1 for category queries the generated review-style title
  // does not answer. seoTitleOverride/seoDescriptionOverride let a specific
  // chair's metadata be hand-tuned without changing the shared template that
  // the rest of the catalog already relies on.
  const title = chair.seoTitleOverride || titleGenerated
  const description = chair.seoDescriptionOverride || desc.slice(0, 160)
  return {
    title,
    description,
    alternates: { canonical: `https://www.massagechairfinder.com/chairs/${params.slug}` },
    openGraph: pageOpenGraph(`https://www.massagechairfinder.com/chairs/${params.slug}`),
  }
}

// ─── CONTENT GENERATORS ──────────────────────────────────────────────────────

function getTrackLabel(chair: Chair): string {
  if (chair.vibrationOnly) return 'Vibration'
  if (!chair.track) return 'Unknown'
  const map: Record<string, string> = { SL: 'SL-Track', L: 'L-Track', S: 'S-Track', Flex: 'Flex-Track' }
  return map[chair.track] || chair.track
}

function trackSummary(chair: Chair): { heading: string; body: string } {
  if (chair.vibrationOnly) {
    return {
      heading: 'Vibration therapy, not rollers',
      body: 'The Laevo ZG uses vibration therapy rather than a roller mechanism, worth knowing upfront before comparing it to other chairs in this price range. For buyers who cannot tolerate deep pressure, are recovering from an injury, or prefer a gentler, whole-body response, this is a meaningful advantage. For buyers seeking firm deep-tissue massage, a roller chair is a better fit.',
    }
  }
  switch (chair.track) {
    case 'SL':
      return {
        heading: 'SL-track: neck to glutes in one pass',
        body: `The ${chair.name} uses an SL-track, which follows the full curve of your spine from the base of the neck through the lower back and under the glutes. This is the right track type for buyers with lower back pain that radiates into the hips. The roller path reaches the sacral area and upper hamstrings that S-track and many L-track chairs miss. If lower back and hip tension is your primary concern, an SL-track chair is almost always the right call.`,
      }
    case 'L':
      return {
        heading: 'L-track: lower back and glute coverage',
        body: `The ${chair.name} uses an L-track, which extends the massage path under the glutes and into the thighs. This makes it well suited for sciatica, hip tightness, and lower back pain. L-track chairs reach further down the body than S-track chairs and cover the glutes more directly, though they typically have slightly less upper-shoulder reach than a full SL-track. For most buyers with chronic lower back complaints, an L-track is a strong choice.`,
      }
    case 'S':
      return {
        heading: 'S-track: neck and upper back focus',
        body: `The ${chair.name} uses an S-track roller, which follows the natural S-curve of the spine from the neck through the upper and mid back. It is best for buyers whose primary concern is upper-body tension: neck stiffness, shoulder tightness, and mid-back ache from desk work. If your lower back pain extends into the hips or glutes, a chair with an L-track or SL-track will serve you better.`,
      }
    case 'Flex':
      return {
        heading: 'Flex-Track: the most complete coverage available',
        body: `The ${chair.name} uses a flex-track mechanism, which combines the reach of an SL-track with the extended lower-body path of an L-track. The roller runs from the neck through the full lower back, under the glutes, and into the thighs. For buyers who need full-body coverage without compromise, particularly those who experience pain in the upper back, lower back, and hips simultaneously, this is one of the most complete track configurations in the consumer market.`,
      }
    default:
      return {
        heading: 'Track type: not confirmed',
        body: `The track type on the ${chair.name} has not been confirmed in our research. We recommend contacting the retailer directly to verify roller coverage before purchasing, particularly if lower back, hip, or glute pain is your primary concern.`,
      }
  }
}

function rollerSummary(chair: Chair): { heading: string; body: string } | null {
  if (chair.vibrationOnly || !chair.roller) return null
  switch (chair.roller) {
    case '4D':
      return {
        heading: '4D roller: depth that adjusts in real time',
        body: 'The 4D roller adds a pulsing, variable depth motion on top of the standard 3D range. The mechanism can push in and retract as it moves along the track, replicating more of the varied pressure a human massage therapist applies. Buyers who find standard massage chairs feel mechanical or repetitive tend to respond well to 4D. It also means you have more control over the experience: softer when you want relaxation, firmer when you need release.',
      }
    case '3D':
      return {
        heading: '3D roller: adjustable depth, predictable control',
        body: 'The 3D roller extends outward from the track to vary massage depth, giving you direct control over how firm or gentle the massage feels. Compared to a 2D roller, this adds real nuance. You can dial in gentle pressure for a relaxing session or increase the depth for something closer to deep-tissue work. For most buyers, 3D is the right balance between capability and simplicity.',
      }
    case '2D':
      return {
        heading: '2D roller: gentle and consistent',
        body: 'The 2D roller follows a fixed depth path along the track, delivering a lighter and more predictable massage experience. If you prefer gentleness over intensity, or if you are new to massage chairs and want to ease in before deciding what kind of pressure works for you, a 2D roller is less likely to feel too intense. It is also worth noting that most returns in this category happen because the massage was too rough: a 2D roller eliminates that risk.',
      }
    case '5D':
      return {
        heading: '5D roller: the most precise mechanism available',
        body: 'The 5D roller system adds micro-adjustment controls beyond 4D, allowing the chair to vary speed, depth, and width simultaneously with fine precision. This is the most sophisticated roller technology currently available in the consumer massage chair market. For buyers who have already owned a 4D chair and want more nuance, or for those who have very specific pressure requirements, 5D offers a level of customization that earlier mechanisms cannot match.',
      }
    default:
      return null
  }
}

function bodyFitSummary(chair: Chair): string {
  const parts: string[] = []
  if (chair.heightMinIn && chair.heightMaxIn) {
    const fmt = (n: number) => `${Math.floor(n / 12)}'${n % 12}"`
    parts.push(`Confirmed height range: ${fmt(chair.heightMinIn)} to ${fmt(chair.heightMaxIn)}.`)
  } else if (chair.heightMaxIn) {
    const fmt = (n: number) => `${Math.floor(n / 12)}'${n % 12}"`
    parts.push(`Maximum confirmed user height: ${fmt(chair.heightMaxIn)}.`)
  }
  if (chair.weightCapacityLbs) {
    parts.push(`Weight capacity: ${chair.weightCapacityLbs} lbs.`)
  }
  if (chair.petiteConfirmed) {
    const fmt = (n: number) => `${Math.floor(n / 12)}'${n % 12}"`
    parts.push(chair.heightMinIn
      ? `Petite-friendly: the listed minimum user height is ${fmt(chair.heightMinIn)}.`
      : `Petite-friendly: confirmed to fit users at 5'0".`)
  }
  if (chair.tallConfirmed && chair.heightMaxIn) {
    const fmt = (n: number) => `${Math.floor(n / 12)}'${n % 12}"`
    parts.push(`Confirmed to accommodate taller users up to ${fmt(chair.heightMaxIn)}.`)
  }
  if (chair.plusSizeConfirmed) {
    parts.push(`Weight capacity confirmed at 300 lbs or above.`)
  }
  if (parts.length === 0) {
    parts.push(`Confirmed body fit specifications are not available for this chair. We recommend contacting the retailer to verify height and weight compatibility before purchasing.`)
  }
  return parts.join(' ')
}

function roomFitSummary(chair: Chair): string {
  if (chair.spaceSaving && typeof chair.wallClearanceIn === 'number') {
    return `This chair uses a space-saving mechanism, which means it reclines forward rather than backward. You only need ${chair.wallClearanceIn}" of clearance between the chair back and the wall when fully reclined, significantly less than the 12-18" required by standard recline chairs. If you are placing this chair in a smaller room, close to a wall, or in a dedicated corner, this is a real advantage.`
  }
  if (chair.spaceSaving) {
    return `This chair has a space-saving design, allowing it to recline with minimal wall clearance. Check the product page for the exact clearance measurement before placing it in a tight space.`
  }
  return `This chair uses a standard recline mechanism. Plan for at least 12-18" of clearance behind the chair and roughly 2-3 feet of open space on each side for easy entry and exit. If room size is a primary concern, look for the space-saving version of this chair, or consider a different model from our catalog.`
}

function featuresLine(chair: Chair): string[] {
  const features: string[] = []
  if (chair.zeroGravity) {
    features.push(chair.zeroGravityStages && chair.zeroGravityStages >= 2 ? `${chair.zeroGravityStages}-stage zero gravity` : 'Zero gravity recline')
  }
  if (chair.heat) features.push('Heat therapy')
  if (chair.foot) features.push('Foot rollers')
  if (chair.calf) features.push('Calf compression')
  if (chair.stretch) features.push('Stretch programs')
  if (chair.aiScanning) features.push('Body scanning')
  if (chair.liftAssist) features.push('Lift-assist')
  if (chair.pemf) features.push('PEMF therapy')
  if (chair.whiteGlove) features.push('White glove delivery')
  if (chair.madeInUSA) features.push('Made in USA')
  return features
}

function relatedChairs(chair: Chair): Chair[] {
  const pool = CHAIRS.filter(c => c.active && c.mcfActive && c.id !== chair.id)
  const tier = priceTier(chair)
  const scored = pool.map(c => {
    let score = 0
    if (c.brand === chair.brand) score += 3
    if (chair.track && c.track === chair.track) score += 2
    if (priceTier(c) === tier) score += 2
    return { c, score }
  })
  scored.sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name))
  return scored.slice(0, 4).map(s => s.c)
}

function verdictSummary(chair: Chair): string {
  const verdicts: Record<string, string> = {
    'osaki-os-pro-yamato': `The Yamato's standout feature is its value-to-feature ratio: stretch programs, heat, foot rollers, and calf compression in an entry-tier L-track chair. The 2D roller and 220 lb weight limit are real constraints. For buyers in the right size range who want a feature-rich entry chair, it consistently earns its recommendation.`,
    'osaki-os-pro-admiral-ii': `The OS-Pro Admiral II is one of the most well-rounded chairs in its price range. You get a 3D SL-track, body scanning, zero gravity, heat, and foot rollers in a space-saving frame that clears the wall in just 2". For buyers with both upper-back and lower-back tension, this chair is a consistent first recommendation.`,
    'osaki-os-pro-maestro-le': `The Maestro LE is Osaki's step-up 4D SL-track offering, and the jump from the Admiral II to this chair is a real one in feel. If the Admiral II's 3D roller feels too light after a trial, the Maestro LE is the natural next look. The wide price range reflects frequent promotions. At the lower end it is strong value.`,
    'osaki-os-pro-4d-duomax': `The DuoMax uses a dual 4D roller mechanism, using two independent roller sets running simultaneously, which is rare in this category. It is a premium investment, best suited for buyers who have already owned a quality massage chair and are looking for something significantly more capable. White glove delivery is included.`,
    'kahuna-lm-6800': `The Kahuna LM-6800 was one of the best-selling entry massage chairs of its era: an L-track that follows the spine from the neck through the glutes, a confirmed 2D roller, two-stage zero gravity, stretch programs, and heat. Kahuna retired the LM-6800 in 2026, so it is no longer in production. The closest current stand-in in our catalog is the Kyota Genki M380, which holds the entry-tier L-track position with an updated roller. If you are cross-shopping Kahuna's own current lineup instead, the Dios-6800 6D is the nearest step up.`,
    'kahuna-lm-6800s': `The LM-6800S shares the LM-6800's L-to-SL upgrade track and three-stage zero gravity, adding a few refinements. It sits at a similar price to its sibling. The choice between them typically comes down to exact feature differences. Compare both before deciding.`,
    'infinity-dynasty-4d': `The Dynasty 4D has one specific distinction worth calling out: it is the only chair in our current catalog with a confirmed minimum height of 5'0". For petite buyers who have found that most massage chairs do not properly fit their frame, this is meaningful data rather than marketing language. The 4D L-track and 300 lb capacity round out a well-specified chair.`,
    'infinity-celebrity': `The Celebrity 3D/4D, formerly sold as the Riage X3, is an L-track chair with a 4D roller. Confirmed 4'6" to 6'4" height range, 300 lb capacity, heat, and foot massage. Affiliate retailer currently being confirmed. Check massagechairstore.com for current availability.`,
    'infinity-genesis-max': `The Genesis Max 4D pairs a 4D L-track with a 49" track length, stretch programs, and 2" wall clearance, making it Infinity's most complete L-track option now that the Evo Max 4D has been discontinued. Worth comparing against the Dynasty 4D if you are in this range.`,
    'human-touch-laevo-zg': `The Laevo ZG is the only vibration chair in our current catalog, and that distinction matters. For buyers who cannot tolerate roller pressure, including those with certain spinal conditions, injury recovery situations, or sensitivity to deep massage, it fills a gap no roller chair can. For everyone else seeking traditional massage chair benefits, a roller chair is the better choice.`,
    'luraco-i9-max-plus': `The Luraco i9 Max Plus is the only massage chair we know of that is manufactured in the United States. It is not inexpensive, but the warranty (3 years of in-home parts and labor, 5 years of parts, 10 years on the leather), the confirmed height range to 6'10", and the domestic manufacturing track record make it a serious option for buyers who prioritize longevity and service access over headline features.`,
    'synca-jp970': `The JP970 brings a 4D roller to its price tier, which is relatively uncommon. Track type is unconfirmed in our research. Verify directly with Synca before purchasing if your pain is specifically in the lower back and hips.`,
    'synca-jp1100': `The JP1100 adds zero gravity and heat to the JP970's 4D roller platform. Same caveat applies on track type: confirm with the retailer before purchasing if lower back or hip coverage is your primary concern.`,
    'daiwa-legacy-4': `The Daiwa Legacy 4 is notable for its confirmed 6'6" height accommodation and L-track coverage with a 3D roller. For buyers who are tall, have lower back and hip pain, and want a premium L-track option, it is worth a close look.`,
    'kyota-genki-m380': `The Kyota Genki M380 is a high-capacity L-track chair, confirmed for buyers up to 6'5" and 330 lbs, one of the higher weight ratings in the catalog. Its 2D roller runs a fixed depth rather than the adjustable depth of a 3D or 4D mechanism, so it suits buyers who want full back-to-glute coverage on a large frame more than fine control over pressure. Zero gravity, heat, and foot and calf rollers are all included. Its price has moved between bands with retailer promotions, so check the current band badge above before comparing.`,
    'amamedics-hilux-4d': `The AmaMedics Hilux 4D has one distinctive feature: the rollers themselves are heated, not just the lumbar pad. This is uncommon and creates a noticeably different massage experience. The heat penetrates with the massage rather than sitting adjacent to it. The 4D L-track with 53" track length adds strong lower-body coverage.`,
    'ogawa-master-drive-le': `The Ogawa Master Drive LE 4D has confirmed SL-track coverage, height range of 5'2" to 6'1", and a 320 lb weight capacity. What makes it unusual is the dual-track mechanism: a 4D roller works the upper back while a separate 3D mechanism targets the glutes simultaneously. It is well-positioned for buyers who want comprehensive SL-track coverage with simultaneous upper and lower body massage.`,
    'ogawa-master-drive-ai': `The Master Drive AI 2.0 builds on the LE's dual-track SL platform with AI body scanning, Alexa voice control, and a second stage of zero gravity recline. The premium over the LE is meaningful. If you use voice control regularly and want the chair to adapt its pressure mapping session-by-session, the AI earns its cost. If those features are incidental, the LE delivers the same core track and roller experience for less.`,
    'ogawa-active-xl': `The Ogawa Active XL 3D is specifically confirmed for users from 5'0" to 6'4" with a 320 lb capacity, notably wider sizing than many chairs in this range. The SL-track with 3D roller and two-stage zero gravity make it a solid choice for buyers who prioritize fit range and lower-back coverage.`,
    'jpmedics-kumo-4d': `The JPMedics Kumo 4D is made in Japan and holds a strong reputation among buyers who have done serious research. The 4D L-track covers the lower back and hips, and the Japanese manufacturing track record speaks to build quality and long-term reliability.`,
    'jpmedics-kaze-duo': `The JPMedics KaZe Duo uses a dual 4D roller mechanism. Track type is unconfirmed, verify before purchasing. The dual-roller configuration is for buyers who want maximum coverage density.`,
    'panasonic-mak1': `The Panasonic MAK1 is the most expensive S-track in the catalog. This is worth saying clearly: if your primary pain is in the lower back or hips, the track configuration will not reach those areas regardless of the price. For buyers focused on neck, shoulder, and upper-back relief who want the most refined S-track experience available, the MAK1's 4D rollers, infrared heat, and Panasonic's engineering depth make it exceptional in that specific context.`,
    'titan-3d-prestige': `The Titan 3D Prestige brings a confirmed SL-track and 3D roller with foot rollers and zero gravity. Titan is a well-established value brand, you are trading some premium finish for solid core specifications at a lower price than equivalent spec chairs from Osaki or Infinity.`,
    'kyota-yugana-m780': `The Yugana M780 4D pairs a 49 inch L-track with a confirmed 300 lb capacity, one of the higher weight ratings in its price tier, while still folding to just 2 inches of wall clearance. Heat, foot and calf rollers, and TrueFit body scanning round out the session. For buyers who need both plus-size capacity and a space-saving frame, which is an uncommon combination at this price, the Yugana M780 is a clear first look.`,
    'dcore-stratus-jp': `The STRATUS-JP is DCORE's entry point into Japanese manufacturing: an L-track 3D roller chair built in Japan rather than assembled from imported parts, with zero gravity recline and heat. Track length is not yet published by the retailer, so buyers whose priority is maximum coverage area should confirm that detail directly before comparing it against longer-track competitors. For buyers who specifically want Japan-made build quality at DCORE's lowest price point, the STRATUS-JP is the chair to start with.`,
  }
  return verdicts[chair.id] || `The ${chair.name} offers ${chair.track ? getTrackLabel(chair) : 'massage'} coverage${chair.roller ? ` via a ${chair.roller} roller` : ''}. For buyers matching the specification profile, it is worth a close look as part of your research.`
}

function faqItems(chair: Chair): Array<{ q: string; a: string }> {
  const items: Array<{ q: string; a: string }> = []

  if (chair.track === 'SL' || chair.track === 'L') {
    items.push({
      q: `Does the ${chair.name} help with sciatica?`,
      a: `${chair.track === 'SL' ? 'SL-track' : 'L-track'} chairs reach the glutes and upper hamstrings, which are the areas most commonly involved in sciatic nerve compression. Many buyers report relief from sciatic flares with regular use. That said, massage chairs are not medical devices, if your symptoms are severe, consult your doctor before relying on a chair as a treatment.`,
    })
  }

  if (chair.track === 'S') {
    items.push({
      q: `Can the ${chair.name} help with lower back pain?`,
      a: `The S-track roller reaches the upper and mid back but does not extend into the lower lumbar, sacral area, or hips. If your lower back pain is in the thoracic or upper lumbar region, an S-track chair can provide some relief. For pain in the lower lumbar, sacrum, or hips, you will need an L-track or SL-track chair.`,
    })
  }

  if (chair.zeroGravity) {
    items.push({
      q: 'What does zero gravity do in a massage chair?',
      a: `Zero gravity recline positions your body so your knees are slightly above your heart, which reduces the load on your spine and allows the massage rollers to make deeper contact along the back. Most buyers find the massage feels more effective in zero gravity than in the upright position. ${chair.zeroGravityStages && chair.zeroGravityStages >= 2 ? 'This chair has ' + chair.zeroGravityStages + '-stage zero gravity, which means it can go deeper into the recline than a single-stage chair.' : ''}`,
    })
  }

  if (chair.spaceSaving) {
    items.push({
      q: 'How close to the wall can this chair sit?',
      a: typeof chair.wallClearanceIn === 'number'
        ? `This chair requires just ${chair.wallClearanceIn}" of clearance between the chair back and the wall when fully reclined. That is the space-saving mechanism working, it reclines forward rather than backward. Most rooms can accommodate this easily.`
        : 'This chair has a space-saving design that reclines forward rather than backward. Check the product spec sheet for the exact wall clearance measurement.',
    })
  }

  items.push({
    q: `Is the ${chair.name} covered by a warranty?`,
    a: `Warranty terms vary by retailer and purchase date. For the most current warranty information, check the product page at the retailer linked above. In general, reputable massage chair brands offer 1-10 year warranties depending on brand and tier, covering structural components separately from soft goods.`,
  })

  return items.slice(0, 4)
}

// ─── ALTERNATIVES PANEL ───────────────────────────────────────────────────────

function AlternativesPanel({
  alts,
  title,
  body,
  subtle = false,
}: {
  alts: Chair[]
  title: string
  body: string
  subtle?: boolean
}) {
  if (!alts.length) return null
  const outerClass = subtle
    ? 'mb-10 pt-6 border-t border-sand'
    : 'mb-10 rounded-xl border border-gold bg-linen px-6 py-5'
  return (
    <div className={outerClass}>
      <h3 className="font-serif text-lg font-semibold text-navy mb-1">{title}</h3>
      <p className="text-sm text-charcoal mb-5">{body}</p>
      <div className="flex flex-col gap-3">
        {alts.map(alt => (
          <div
            key={alt.id}
            className="flex items-center justify-between gap-4 bg-white rounded-lg p-4 border border-sand"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-warm-gray uppercase tracking-wide mb-0.5">
                {alt.brand}
              </p>
              <p className="font-serif font-semibold text-navy text-sm leading-snug">
                {alt.name}
              </p>
              <div className="mt-0.5"><PriceBadge chair={alt} /></div>
            </div>
            {resolveAffiliateUrl(alt) ? (
              <a
                href={resolveAffiliateUrl(alt)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 text-sm py-2 px-4"
              >
                Shop This Chair
              </a>
            ) : (
              <Link
                href={'/chairs/' + alt.id}
                className="shrink-0 text-sm py-2 px-4 rounded border border-gold text-gold font-semibold hover:bg-gold hover:text-white transition-colors"
              >
                View Details
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── WHAT BUYERS REPORT ─────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  const stars = Math.round(rating)
  return (
    <span
      className="text-gold text-lg leading-none tracking-tight"
      aria-label={rating + " out of 5 stars"}
    >
      {"★".repeat(stars) + "☆".repeat(5 - stars)}
    </span>
  )
}

function WhatBuyersReport({ chair }: { chair: Chair }) {
  if (!chair.reviewRating) return null
  const rating = chair.reviewRating
  const count  = chair.reviewCount || 0
  const domain = chair.reviewSource || ""
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="text-2xl font-serif text-navy mb-4">What buyers are saying</h2>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <StarRating rating={rating} />
        <span className="font-semibold text-charcoal">{rating.toFixed(1)}</span>
        {count > 0 && (
          <span className="text-warm-gray text-sm">
            {count.toLocaleString()}{" "}{count === 1 ? "review" : "reviews"}
            {domain ? (
              <>
                {" "}at{" "}
                <span>{domain}</span>
              </>
            ) : null}
          </span>
        )}
      </div>
      {chair.awards && chair.awards.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {chair.awards.map(award => (
            <span
              key={award}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-linen border border-gold text-gold"
            >
              {award}
            </span>
          ))}
        </div>
      )}
      {chair.buyerThemes && chair.buyerThemes.length > 0 && (
        <ul className="space-y-2 mt-2">
          {chair.buyerThemes.map(theme => (
            <li key={theme} className="flex items-start gap-3 text-sm text-charcoal">
              <span className="text-teal font-bold flex-shrink-0 mt-0.5">&#10003;</span>
              <span>{theme}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default async function ChairPage({ params }: { params: { slug: string } }) {
  // Find in chairs.ts
  const chair = CHAIRS.find(c => c.id === params.slug)
  if (!chair) notFound()

  const c = chair
  const isDiscontinued = !c.active
  const isOOS = c.active && c.inStock === false

  // Resolve alternative chairs for OOS/discontinued panels
  const alternatives: Chair[] = (c.alternativeIds || [])
    .map(id => CHAIRS.find(ch => ch.id === id))
    .filter((ch): ch is Chair => !!ch)

  const trackInfo = trackSummary(c)
  const rollerInfo = rollerSummary(c)
  const features = featuresLine(c)
  const verdict = verdictSummary(c)
  const related = relatedChairs(c)
  const faqs = faqItems(c)
  const brandSlug = c.brand.toLowerCase().replace(/\s+/g, '-')

  const availability = isDiscontinued || isOOS
    ? 'https://schema.org/OutOfStock'
    : 'https://schema.org/InStock'

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: categoryName(c.name),
    brand: { '@type': 'Brand', name: c.brand },
    description: `${categoryName(c.name)}${c.track ? ', ' + getTrackLabel(c) : ''}${c.roller ? ', ' + c.roller + ' roller' : ''}. ${priceBand(c).range}.`,
    offers: {
      '@type': 'Offer',
      availability,
      url: 'https://www.massagechairfinder.com/chairs/' + params.slug,
    },
    ...(c.reviewRating ? {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: c.reviewRating,
        reviewCount: c.reviewCount || 1,
        bestRating: 5,
        worstRating: 1,
      },
    } : {}),
  }

  // BreadcrumbList, mirroring the visible breadcrumb nav rendered below
  // (All chairs > brand > chair name). No visible markup change; this only
  // describes navigation structure that already exists on the page. Chair
  // pages were the one major template still missing this (brand and
  // compare pages already carry it).
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.massagechairfinder.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'All Chairs',
        item: 'https://www.massagechairfinder.com/chairs',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: c.brand,
        item: `https://www.massagechairfinder.com/brands/${brandSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: categoryName(c.name),
        item: `https://www.massagechairfinder.com/chairs/${params.slug}`,
      },
    ],
  }

  // The FAQ block below is rendered on every chair page but was never emitted as
  // structured data, so 145 pages were ineligible for FAQ rich results and gave AI
  // engines no machine-readable Q&A to cite. Emitted as a @graph next to Product.
  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  } : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="section max-w-5xl">

        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-warm-gray flex gap-2">
          <Link href="/chairs" className="hover:text-bronze transition-colors">All chairs</Link>
          <span>/</span>
          <Link href={'/brands/' + brandSlug} className="hover:text-bronze transition-colors">{c.brand}</Link>
          <span>/</span>
          <span className="text-charcoal">{c.name}</span>
        </nav>

        {/* Discontinued notice + alternatives (top of page) */}
        {isDiscontinued && (
          <>
            <div className="mb-6 flex items-start gap-3 rounded-lg border border-terra/40 bg-terra/5 px-5 py-4">
              <span className="text-terra font-bold text-lg leading-none mt-0.5">&#9888;</span>
              <div>
                <p className="font-semibold text-terra">Chair Discontinued</p>
                <p className="text-sm text-charcoal mt-1">
                  This model is no longer in production. The page and specs below are preserved for research.
                  See the alternatives below to find the closest available chair today.
                </p>
              </div>
            </div>
            <AlternativesPanel
              alts={alternatives}
              title="Still available alternatives"
              body="These chairs share the closest combination of track type, roller, and price to the discontinued model."
            />
          </>
        )}

        {/* Hero */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 mb-14${isDiscontinued ? ' opacity-75' : ''}`}>
          {/* Image */}
          {(() => {
            const imgSrc = c.imageUrl || c.goodwinImageUrl
            const isRoomShot = imgSrc && c.imageWhiteBg === false
            return (
              <div className={`relative h-80 rounded-xl overflow-hidden${isRoomShot ? '' : ' bg-white border border-sand'}`}>
                {imgSrc ? (
                  <Image
                    src={imgSrc}
                    alt={c.name + ' massage chair'}
                    fill
                    className={isRoomShot ? 'object-cover' : 'object-contain p-6'}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-warm-gray text-sm bg-white border border-sand rounded-xl">Photo coming soon</div>
                )}
              </div>
            )
          })()}

          {/* Summary panel */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-warm-gray text-sm font-medium mb-1 uppercase tracking-wide">{c.brand}</p>
              <h1 className="text-3xl font-serif font-bold text-navy mb-2">{categoryName(c.name)}</h1>

              {/* Status badges */}
              <div className="flex flex-wrap gap-2 mb-2">
                {isDiscontinued && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full border border-terra text-terra bg-white">
                    Discontinued
                  </span>
                )}
                {isOOS && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full border border-terra text-terra bg-white">
                    Out of Stock
                  </span>
                )}
              </div>

              <div className="mb-1"><PriceBadge chair={c} /></div>
              {c.priceEstimated && <p className="text-sm text-warm-gray mb-3">Price is estimated, verify on retailer site</p>}

              {!isDiscontinued && <VerdictBadge chair={c} />}

              {/* Key spec pills */}
              <div className="flex flex-wrap gap-2 my-4">
                {c.vibrationOnly ? (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Vibration Therapy</span>
                ) : (
                  <>
                    {c.track && (
                      <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">{getTrackLabel(c)}</span>
                    )}
                    {c.roller && (
                      <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">{c.roller} Roller</span>
                    )}
                  </>
                )}
                {c.zeroGravity && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Zero Gravity</span>
                )}
                {c.heat && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Heat Therapy</span>
                )}
                {c.spaceSaving && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Space-Saving</span>
                )}
                {c.aiScanning && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Body Scan</span>
                )}
                {c.madeInUSA && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Made in USA</span>
                )}
                {c.petiteConfirmed && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Petite-Friendly</span>
                )}
                {c.tallConfirmed && (
                  <span className="border border-terra text-terra text-xs font-medium px-3 py-1 rounded-full">Tall-Friendly</span>
                )}
              </div>
            </div>

            {/* Rating line - shown when reviewRating exists */}
            {c.reviewRating && (
              <p className="text-sm text-warm-gray mt-3">
                <span className="text-gold">{"★".repeat(Math.round(c.reviewRating))}</span>
                {" "}{c.reviewRating.toFixed(1)}
                {c.reviewCount ? " · " + c.reviewCount.toLocaleString() + " reviews" : ""}
              </p>
            )}

            {/* CTA: hidden for discontinued, live for active and OOS */}
            {!isDiscontinued && resolveAffiliateUrl(c) && (
              <div className="mt-4 space-y-3">
                <a
                  href={resolveAffiliateUrl(c)}
                  target="_blank"
                  rel="sponsored noopener"
                  className="btn-primary block text-center py-3 px-6 rounded font-semibold"
                  data-chair-slug={c.id}
                  data-chair-name={c.name}
                  data-brand={c.brand}
                >
                  Shop This Chair
                </a>
              </div>
            )}
          </div>
        </div>

        {/* OOS alternatives (between hero and quick take) */}
        {isOOS && (
          <AlternativesPanel
            alts={alternatives}
            title="Looking for something available now?"
            body="This chair is temporarily out of stock. These are the closest alternatives we recommend while you wait."
            subtle={true}
          />
        )}

        {/* Quick take */}
        <div className="mb-12 max-w-2xl rounded-lg px-6 py-5" style={{ background: 'rgba(209,128,62,0.06)', border: '1px solid rgba(209,128,62,0.25)' }}>
          <p className="text-sm font-semibold text-warm-gray uppercase tracking-wide mb-2">Quick take</p>
          <p className="text-charcoal leading-relaxed">{verdict}</p>
        </div>

        {/* Track type section */}
        <div className="mb-10">
          <h2 className="text-2xl font-serif text-navy mb-3">{trackInfo.heading}</h2>
          <p className="text-charcoal leading-relaxed max-w-2xl">{trackInfo.body}</p>
        </div>

        {/* Roller section */}
        {rollerInfo && (
          <div className="mb-10">
            <h2 className="text-2xl font-serif text-navy mb-3">{rollerInfo.heading}</h2>
            <p className="text-charcoal leading-relaxed max-w-2xl">{rollerInfo.body}</p>
          </div>
        )}

        {/* Features */}
        {features.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-serif text-navy mb-4">What&apos;s included</h2>
            <ul className="space-y-2 max-w-xs">
              {features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-charcoal">
                  <span className="text-teal font-bold flex-shrink-0">&#10003;</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Body fit */}
        <div className="mb-10">
          <h2 className="text-2xl font-serif text-navy mb-3">Will it fit your body?</h2>
          <p className="text-charcoal leading-relaxed max-w-2xl">{bodyFitSummary(c)}</p>
          {(!c.heightMinIn && !c.heightMaxIn && !c.weightCapacityLbs) && (
            <p className="text-sm text-warm-gray mt-3">
              Not sure if this chair fits? <Link href="/finder" className="text-bronze hover:text-gold">Try our chair finder</Link>, it filters by your height and weight.
            </p>
          )}
        </div>

        {/* Room fit */}
        <div className="mb-10">
          <h2 className="text-2xl font-serif text-navy mb-3">Will it fit your room?</h2>
          <p className="text-charcoal leading-relaxed max-w-2xl">{roomFitSummary(c)}</p>
          <p className="text-sm text-warm-gray mt-3">
            Need help planning your space? See our <Link href="/learn/room-fit" className="text-bronze hover:text-gold">room fit guide</Link>.
          </p>
        </div>

        {/* Related guides (opt-in; only for chairs whose strongest ranking signal belongs to a category guide, not this review) */}
        {c.relatedGuides && c.relatedGuides.length > 0 && (
          <div className="mb-10">
            <p className="text-sm text-warm-gray">
              Looking for this as a category rather than this specific model? See our{" "}
              {c.relatedGuides.map((g, i) => (
                <span key={g.slug}>
                  <Link href={"/learn/" + g.slug} className="text-bronze hover:text-gold">{g.label}</Link>
                  {i < (c.relatedGuides as { slug: string; label: string }[]).length - 1 ? " and our " : "."}
                </span>
              ))}
            </p>
          </div>
        )}

        {/* Spec table */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif text-navy mb-4">Specs</h2>
          <div className="card overflow-hidden p-0 border border-sand">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Brand', c.brand],
                  ['Track Type', c.track ? getTrackLabel(c) : 'Not confirmed'],
                  ['Roller', c.vibrationOnly ? 'Vibration (no roller)' : c.roller ? c.roller : 'Not confirmed'],
                  ['Track Length', c.trackLengthIn ? c.trackLengthIn + '"' : null],
                  ['Price', priceBand(c).range],
                  ['Zero Gravity', c.zeroGravity ? (c.zeroGravityStages ? c.zeroGravityStages + '-stage' : 'Yes') : c.zeroGravity === false ? 'No' : 'Not confirmed'],
                  ['Heat Therapy', c.heat === true ? 'Yes' : c.heat === false ? 'No' : 'Not confirmed'],
                  ['Foot Rollers', c.foot === true ? 'Yes' : c.foot === false ? 'No' : 'Not confirmed'],
                  ['Calf Compression', c.calf === true ? 'Yes' : c.calf === false ? 'No' : null],
                  ['Stretch Programs', c.stretch === true ? 'Yes' : c.stretch === false ? 'No' : null],
                  ['Body Scanning', c.aiScanning === true ? 'Yes' : null],
                  ['Space-Saving', c.spaceSaving ? (typeof c.wallClearanceIn === 'number' ? 'Yes, ' + c.wallClearanceIn + '" wall clearance' : 'Yes') : 'No'],
                  ['User Height Range', (c.heightMinIn && c.heightMaxIn) ? Math.floor(c.heightMinIn/12)+"'"+c.heightMinIn%12+'" to '+Math.floor(c.heightMaxIn/12)+"'"+c.heightMaxIn%12+'"' : c.heightMaxIn ? 'Up to '+Math.floor(c.heightMaxIn/12)+"'"+c.heightMaxIn%12+'"' : null],
                  ['Weight Capacity', c.weightCapacityLbs ? c.weightCapacityLbs + ' lbs' : null],
                  ['Made in USA', c.madeInUSA === true ? 'Yes' : null],
                  ['White Glove Delivery', c.whiteGlove === true ? 'Included' : null],
                ]
                  .filter(([, v]) => v !== null && v !== undefined)
                  .map(([label, value], i) => (
                    <tr key={String(label)} className={i % 2 === 0 ? 'bg-linen' : 'bg-white'}>
                      <td className="py-3 px-5 font-medium text-charcoal w-2/5">{label}</td>
                      <td className="py-3 px-5 text-warm-gray">{value}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* What buyers are saying */}
        <WhatBuyersReport chair={c} />

        {/* FAQ */}
        {faqs.length > 0 && (
          <div className="mb-12 max-w-2xl">
            <h2 className="text-2xl font-serif text-navy mb-6">Common questions</h2>
            <div className="space-y-5">
              {faqs.map(({ q, a }) => (
                <div key={q} className="border-b border-sand pb-5">
                  <p className="font-semibold text-charcoal mb-2">{q}</p>
                  <p className="text-warm-gray leading-relaxed text-base">{a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category directories this chair is picked for (internal links) */}
        {bestDirectoriesFor(c.id).length > 0 && (
          <div className="mb-12 max-w-2xl">
            <h2 className="text-2xl font-serif text-navy mb-4">Where the {c.name} is a pick</h2>
            <p className="text-warm-gray mb-4 text-base leading-relaxed">
              If you arrived here from a category search rather than looking for this model by name, these directories compare the {c.name} against the rest of the field on the same need.
            </p>
            <ul className="flex flex-col gap-3">
              {bestDirectoriesFor(c.id).map(b => (
                <li key={b.slug} className="flex items-baseline gap-2">
                  <span className="text-navy">&rsaquo;</span>
                  <Link href={"/best/" + b.slug} className="text-bronze hover:text-gold font-medium">
                    {b.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related chairs (sibling internal links) */}
        {related.length > 0 && (
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-serif text-navy mb-4">Related chairs to compare</h2>
            <p className="text-warm-gray mb-4 text-base leading-relaxed">
              Weighing the {c.name} against other options? These sit in a comparable range on track type, roller, or price, and are worth a look before you decide.
            </p>
            <ul className="flex flex-col gap-3">
              {related.map(rc => (
                <li key={rc.id}>
                  <Link href={'/chairs/' + rc.id} className="text-bronze hover:text-gold font-medium">
                    {rc.name} review
                  </Link>
                  <span className="text-warm-gray text-sm"> ({getTrackLabel(rc)}, {priceBand(rc).range})</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Internal links */}
        <div className="bg-sand rounded-xl p-6 mb-8 max-w-lg">
          <p className="font-semibold text-charcoal mb-4">Keep researching</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/finder" className="text-center py-2 px-5 rounded text-sm font-semibold border border-gold text-gold hover:bg-gold hover:text-white transition-colors">
              Find my chair
            </Link>
            <Link href="/learn" className="text-center py-2 px-5 rounded text-sm font-semibold border border-gold text-gold hover:bg-gold hover:text-white transition-colors">
              Learning Center
            </Link>
            <Link href="/buyers-guide" className="text-center py-2 px-5 rounded text-sm font-semibold border border-gold text-gold hover:bg-gold hover:text-white transition-colors">
              Buyer&apos;s Guide
            </Link>
            <Link href={'/brands/' + brandSlug} className="text-center py-2 px-5 rounded text-sm font-semibold border border-gold text-gold hover:bg-gold hover:text-white transition-colors">
              All {c.brand} chairs
            </Link>
          </div>
        </div>

        {/* Disclosure */}
        <p className="text-xs text-warm-gray">
          Massage Chair Finder is reader-supported. We may earn a commission if you purchase through links on this page, at no extra cost to you.{' '}
          <Link href="/disclosure" className="underline hover:text-bronze">See our disclosure policy.</Link>
        </p>

      </div>
    </>
  )
}
