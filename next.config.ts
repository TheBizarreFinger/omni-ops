import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pdf-parse', 'canvas'],
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse', 'canvas'],
  },
};

export default nextConfig;
