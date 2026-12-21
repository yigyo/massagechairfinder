import { notFound } from 'next/navigation'

// Every real /best page has its own folder under app/best/, and those take priority over
// this route. So this catch-all only ever received made-up slugs (/best/zero-gravity,
// /best/anything), and it used to render them as an unfiltered all-chairs page with a 200:
// soft 404s. It now returns a real 404. Removed the old renderer on 2026-12-21.
export default function BestCategoryPage() {
  notFound()
}
