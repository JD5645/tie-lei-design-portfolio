// Cloudflare Pages static responses ignore Range. Keep its static asset store
// and serve byte ranges for the three lightweight MP4s used by the players.
const previewPrefix = '/assets/viewer/02-AIGC/04-AI';

function byteRange(value, length) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(length - 1, Number(match[2])) : length - 1;
  return start <= end && start < length ? { start, end } : null;
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (request.method !== 'GET' || !pathname.startsWith(previewPrefix) || !pathname.endsWith('.preview.mp4')) {
      return env.ASSETS.fetch(request);
    }
    const range = request.headers.get('Range');
    if (!range) return env.ASSETS.fetch(request);

    const upstream = new Request(request);
    upstream.headers.delete('Range');
    upstream.headers.delete('If-Range');
    const asset = await env.ASSETS.fetch(upstream);
    if (asset.status !== 200 || asset.headers.get('Content-Type')?.split(';')[0] !== 'video/mp4') return asset;

    const ifRange = request.headers.get('If-Range');
    if (ifRange && (ifRange.startsWith('W/') || ifRange !== asset.headers.get('ETag'))) return asset;

    const bytes = await asset.arrayBuffer();
    const size = bytes.byteLength;
    const selection = byteRange(range, size);
    const headers = new Headers(asset.headers);
    headers.delete('Content-Encoding');
    headers.set('Accept-Ranges', 'bytes');
    if (!selection) {
      headers.set('Content-Range', `bytes */${size}`);
      headers.set('Content-Length', '0');
      return new Response(null, { status: 416, headers });
    }

    const { start, end } = selection;
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
  },
};
