export default function sitemap() {
  return ['', '/services', '/showcase', '/pricing', '/about', '/pay-it-forward', '/contact', '/legal/terms', '/legal/refunds', '/legal/privacy']
    .map((path) => ({ url: `https://www.webcircuituk.com${path}` }));
}
