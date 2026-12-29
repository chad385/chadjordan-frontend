import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_WORDMARK } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_WORDMARK,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#F4F3EE",
    theme_color: "#0B0B0C",
  };
}
