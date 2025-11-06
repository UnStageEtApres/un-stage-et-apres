import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/app2test',
  assetPrefix: '/app2test',
  images: {
    unoptimized: true
  },
  trailingSlash: true,
};

export default nextConfig;