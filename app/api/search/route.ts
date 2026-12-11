import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();
    if (typeof query !== 'string' || !query.trim()) {
      return NextResponse.json({ error: 'Enter a search term.' }, { status: 400 });
    }

    const apiKey = process.env.FIRECRAWL_API_KEY;
    if (!apiKey) {
      console.error('[search] FIRECRAWL_API_KEY is missing in the deployment environment');
      return NextResponse.json(
        { error: 'Search is not configured. Add FIRECRAWL_API_KEY to Vercel environment variables, then redeploy.' },
        { status: 503 }
      );
    }

    const searchResponse = await fetch('https://api.firecrawl.dev/v2/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query: query.trim(),
        limit: 10,
        scrapeOptions: { formats: [{ type: 'markdown' }], onlyMainContent: true },
      }),
      cache: 'no-store',
    });

    const responseText = await searchResponse.text();
    let searchData: any = {};
    try { searchData = responseText ? JSON.parse(responseText) : {}; } catch { searchData = {}; }

    if (!searchResponse.ok || searchData.success === false) {
      const providerMessage = searchData.error || searchData.message || `Firecrawl returned HTTP ${searchResponse.status}`;
      console.error('[search] Firecrawl request failed:', searchResponse.status, providerMessage);
      return NextResponse.json(
        { error: `Search provider error: ${providerMessage}` },
        { status: searchResponse.status >= 400 && searchResponse.status < 600 ? searchResponse.status : 502 }
      );
    }

    const webResults = Array.isArray(searchData.data?.web)
      ? searchData.data.web
      : Array.isArray(searchData.data) ? searchData.data : [];
    const results = webResults.map((result: any) => ({
          url: result.url,
          title: result.title || result.url,
          description: result.description || result.metadata?.description || '',
          markdown: result.markdown || '',
          // Generate a visual website preview so name searches return image-backed template cards.
          screenshot: typeof result.url === 'string'
            ? `https://image.thum.io/get/width/1200/crop/800/noanimate/${result.url}`
            : null,
        })).filter((result: any) => typeof result.url === 'string' && result.url.length > 0);
    return NextResponse.json({ results });
  } catch (error) {
    console.error('[search] Search route error:', error);
    return NextResponse.json(
      { error: 'Search request failed. Check the deployment logs for details.' },
      { status: 500 }
    );
  }
}
