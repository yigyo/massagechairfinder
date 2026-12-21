import { NextRequest, NextResponse } from 'next/server'
import { siteSearch } from '@/lib/site-search'

// Site search for the nav box and the /search page. Built from live catalog data
// (lib/site-search.ts); replaced the Algolia index on 2026-12-20.
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').slice(0, 100)
  const limit = Math.min(Math.max(parseInt(req.nextUrl.searchParams.get('limit') || '8', 10) || 8, 1), 50)
  const hits = siteSearch(q, limit)
  return NextResponse.json(
    { hits, query: q },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' } },
  )
}
