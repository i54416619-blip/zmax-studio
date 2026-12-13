import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/demos/velora",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
