import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 允許 Unsplash 圖片（demo 用），真實專案放自己的 CDN domain
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
