import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const retiredToHome = [
  "/audit",
  "/audit/:path*",
  "/services",
  "/services/:path*",
  "/blog",
  "/blog/:path*",
  "/work/nasa",
  "/work/nasa/:path*",
  "/work/gshock",
  "/work/gshock/:path*",
  "/work/panerai",
  "/work/panerai/:path*",
  "/work/porsche",
  "/work/porsche/:path*",
];

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  async redirects() {
    return retiredToHome.map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
