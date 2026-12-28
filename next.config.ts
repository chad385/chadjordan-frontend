import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const retiredToWork = [
  "/blog",
  "/blog/:path*",
  "/services",
  "/work/nasa",
  "/work/gshock",
  "/work/panerai",
  "/work/porsche",
];

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  async redirects() {
    return [
      ...retiredToWork.map((source) => ({
        source,
        destination: "/work",
        statusCode: 301 as const,
      })),
      { source: "/audit", destination: "/contact", statusCode: 301 as const },
    ];
  },
};

export default nextConfig;
