export default {
  experimental: { serverActions: { bodySizeLimit: '4mb' } },
  async redirects() {
    return [
      { source: '/about', destination: '/#founder', permanent: true },
      { source: '/contact', destination: '/#start', permanent: true },
    ];
  },
};
