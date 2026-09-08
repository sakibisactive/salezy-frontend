import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows testing on mobile or other laptops on the local Wi-Fi network
  allowedDevOrigins: ["192.168.10.163"],
  images: {
    qualities: [75, 95],
    // Whitelist placeholder image hosts for mock data
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};

export default nextConfig;
