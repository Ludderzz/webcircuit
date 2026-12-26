// Server only. Photographs a website with Microlink and stores it in your bucket.
import { db } from './settings';

export async function capture(site: string, seconds: number): Promise<string> {
  const key = process.env.MICROLINK_API_KEY; // optional, for a paid plan
  const query = new URLSearchParams({
    url: /^https?:\/\//i.test(site) ? site : `https://${site}`,
    screenshot: 'true', 'screenshot.type': 'jpeg', meta: 'false', force: 'true',
    'viewport.width': '1280', 'viewport.height': '800',
    waitForTimeout: String(seconds * 1000),
  });
  const res = await fetch(`https://${key ? 'pro' : 'api'}.microlink.io?${query}`, {
    headers: key ? { 'x-api-key': key } : {},
    signal: AbortSignal.timeout(45_000),
    cache: 'no-store',
  });
  const body = await res.json();
  const shot = body.data?.screenshot?.url;
  if (!shot) throw new Error(body.message ?? `Screenshot service returned ${res.status}`);

  const image = await (await fetch(shot, { signal: AbortSignal.timeout(20_000) })).blob();
  const bucket = db().storage.from('site-assets');
  const path = `shots/${crypto.randomUUID()}.jpg`;
  const { error } = await bucket.upload(path, image, { contentType: 'image/jpeg' });
  if (error) throw new Error(error.message);
  return bucket.getPublicUrl(path).data.publicUrl;
}
