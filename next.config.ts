import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones on the same home Wi-Fi (addresses like 192.168.x.x) use the
  // development server. Without this, the page loads on the phone but its
  // buttons don't work. This only affects `npm run dev`, not the live site.
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
