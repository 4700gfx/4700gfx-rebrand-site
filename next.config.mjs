/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
export default {
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/img/:path*', headers: longCache },
    ];
  },
  // old one-page site anchors and .html links keep working
  async redirects() {
    return ['about', 'audit', 'book', 'checklist', 'contact', 'insights', 'pricing', 'privacy', 'services', 'terms', 'work']
      .map(p => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true }))
      .concat([{ source: '/index.html', destination: '/', permanent: true }]);
  },
};
