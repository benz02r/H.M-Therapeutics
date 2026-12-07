/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The old Policy page now lives under FAQs
      { source: "/policy", destination: "/faqs", permanent: true },
    ];
  },
};

export default nextConfig;
