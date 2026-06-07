import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q')?.trim()
  if (!q) return Response.json({ features: [] })

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
  if (!token) return Response.json({ error: 'Mapbox token not configured' }, { status: 500 })

  const url = new URL('https://api.mapbox.com/search/geocode/v6/forward')
  url.searchParams.set('q', q)
  url.searchParams.set('access_token', token)
  url.searchParams.set('limit', '10')
  url.searchParams.set('proximity', '139.6917,35.6895')
  url.searchParams.set('country', 'JP')
  url.searchParams.set('language', 'en')

  const res = await fetch(url.toString())
  if (!res.ok) return Response.json({ features: [] }, { status: res.status })

  const data = await res.json()
  return Response.json({ features: data.features ?? [] })
}
