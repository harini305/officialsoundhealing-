/** @type {import('next').NextConfig} */
const to = (source, anchor) => ({ source, destination: `/${anchor}`, permanent: true });

const nextConfig = {
  images: { unoptimized: true },
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  async redirects() {
    return [
      to('/training-immersions-and-retreats', '#training'),
      to('/new-online-course-going-live-nov-24-2026', '#training'),
      to('/event/:slug*', '#training'),
      to('/events', '#sessions'),
      to('/events/:slug*', '#sessions'),
      to('/private-sound-healing-in-bali', '#sessions'),
      to('/book-a-one-on-one-sound-healing', '#sessions'),
      to('/sound-medicine', '#sessions'),
      to('/bali-sound-healers-collective', '#about'),
      to('/shervin-boloorian', '#about'),
      to('/bali-sound-healing/:slug*', '#about'),
      to('/press-release-and-media-kit', '#about'),
      to('/discover-shervin-boloorian-sound-healing-pioneer-global-peace-award-winner', '#about'),
      to('/tama-do', '#method'),
      to('/testimonials', '#voices'),
      to('/contact-us-sound-healing-bali', '#contact'),
      to('/thank-you', '#contact'),
      to('/privacy-policy', 'privacy'),
      to('/blog', ''),
      to('/category/:slug*', ''),
    ];
  },
};

export default nextConfig;
