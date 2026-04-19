import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url')

  if (!url) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 })
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; LinkHub/1.0)',
      },
    })

    clearTimeout(timeout)

    const html = await response.text()

    const ogTitle = extractMeta(html, 'og:title') || extractTitle(html)
    const ogDescription = extractMeta(html, 'og:description') || extractMeta(html, 'description')
    const ogImage = extractMeta(html, 'og:image')
    const ogSiteName = extractMeta(html, 'og:site_name')

    // Resolve relative image URLs
    let resolvedImage = ogImage
    if (ogImage && !ogImage.startsWith('http')) {
      try {
        resolvedImage = new URL(ogImage, url).toString()
      } catch {
        resolvedImage = ogImage
      }
    }

    return NextResponse.json({
      title: ogTitle,
      description: ogDescription,
      image: resolvedImage,
      siteName: ogSiteName,
      url,
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
      },
    })
  } catch {
    return NextResponse.json({
      title: null,
      description: null,
      image: null,
      siteName: null,
      url,
    })
  }
}

function extractMeta(html: string, property: string): string | null {
  const patterns = [
    new RegExp(`<meta[^>]*property=["']${property}["'][^>]*content=["']([^"']*)["']`, 'i'),
    new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*property=["']${property}["']`, 'i'),
    new RegExp(`<meta[^>]*name=["']${property}["'][^>]*content=["']([^"']*)["']`, 'i'),
    new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*name=["']${property}["']`, 'i'),
  ]

  for (const pattern of patterns) {
    const match = html.match(pattern)
    if (match?.[1]) return match[1]
  }

  return null
}

function extractTitle(html: string): string | null {
  const match = html.match(/<title[^>]*>([^<]*)<\/title>/i)
  return match?.[1]?.trim() || null
}
