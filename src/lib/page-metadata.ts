import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";
import { absoluteUrl, configuredSiteUrl } from "@/lib/site-url";

const DEFAULT_OG_IMAGE = "/media/nordlys/nordlys-03-hero-landscape-fog.webp";
const DEFAULT_OG_ALT = "NORDLYS campaign still, a figure walking into fog";

export function publicPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_ALT,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const site = configuredSiteUrl();
  const url = path === "/" ? site : `${site}${path}`;
  const socialTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
  const socialImage = absoluteUrl(image, site);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: socialImage, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}

export const NOINDEX_ROBOTS = { index: false, follow: false } as const;
