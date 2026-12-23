// Runs only for /videos/* (run_worker_first in wrangler.jsonc) and for paths that match no file.
// Cloudflare static assets answer Range requests with 200 and the whole file, but Safari
// needs 206 to play video, so this slices single ranges out of the asset.
// https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

/** Inclusive byte positions, 'unsatisfiable', or null when the header should be ignored. */
function parseRange(header: string, size: number): [number, number] | 'unsatisfiable' | null {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null; // other units, several ranges, nonsense
  if (!match[1]) {
    const length = Math.min(Number(match[2]), size);
    return length > 0 ? [size - length, size - 1] : 'unsatisfiable';
  }
  const start = Number(match[1]);
  const end = match[2] ? Number(match[2]) : Infinity;
  if (end < start) return null;
  return start < size ? [start, Math.min(end, size - 1)] : 'unsatisfiable';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // asked without Range, which it ignores anyway: with it, it leaves out Cache-Control
    const plain = new Request(request);
    plain.headers.delete('Range');
    const asset = await env.ASSETS.fetch(plain);
    // 404, 304, redirects and everything outside /videos/ go through untouched
    if (asset.status !== 200 || !new URL(request.url).pathname.startsWith('/videos/')) return asset;

    const headers = new Headers(asset.headers);
    headers.set('Accept-Ranges', 'bytes');
    const full = () => new Response(asset.body, { status: 200, headers });

    const range = request.headers.get('Range');
    const ifRange = request.headers.get('If-Range');
    if (request.method !== 'GET' || !range) return full();
    // the client's copy is of another version: a partial answer would mix the two
    if (ifRange && ifRange !== headers.get('ETag')) return full();

    // reads the whole file into memory, and requests running at once share 128 MB: keep clips to a few MB
    const bytes = await asset.arrayBuffer();
    const parsed = parseRange(range, bytes.byteLength);
    if (!parsed) return new Response(bytes, { status: 200, headers });

    headers.delete('Content-Length'); // the runtime sets it from the body
    if (parsed === 'unsatisfiable') {
      headers.set('Content-Range', `bytes */${bytes.byteLength}`);
      headers.delete('Content-Type');
      return new Response(null, { status: 416, headers });
    }
    const [start, end] = parsed;
    headers.set('Content-Range', `bytes ${start}-${end}/${bytes.byteLength}`);
    return new Response(bytes.slice(start, end + 1), { status: 206, headers });
  },
};
