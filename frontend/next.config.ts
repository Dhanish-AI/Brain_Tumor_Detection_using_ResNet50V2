import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow base64 data URIs for stored MRI images
    unoptimized: true,
  },
};

export default nextConfig;
