import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  assetPrefix: "/assets",
  experimental: {
    inlineCss: true,
  },
  // Serve the prefixed paths locally, as a CDN in front of the app would.
  async rewrites() {
    return [{ source: "/assets/_next/:path*", destination: "/_next/:path*" }];
  },
};

export default nextConfig;
