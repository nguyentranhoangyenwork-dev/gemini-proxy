export async function POST(request) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key');
  const model = url.searchParams.get('model') || 'gemini-3.5-flash-lite';
  const targetUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const res = await fetch(targetUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: await request.text(),
  });

  return new Response(await res.text(), {
    status: res.status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function GET() {
  return new Response(JSON.stringify({ ok: true, region: 'US (Vercel)' }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
