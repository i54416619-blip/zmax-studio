import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/demos/the-flavour-house",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
