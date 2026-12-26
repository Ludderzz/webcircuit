export default function sitemap() {
  return ['', '/showcase', '/legal/terms', '/legal/refunds', '/legal/privacy']
    .map((path) => ({ url: `https://www.webcircuituk.com${path}` }));
}
