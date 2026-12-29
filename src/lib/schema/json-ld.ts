/**
 * JSON-LD Generator
 * Structured data for the public portfolio prefers Person and CreativeWork.
 * Service, ProfessionalService, Offer, and pricing markup are omitted.
 */

import type { Tables } from "@/types/database";
import { configuredSiteUrl } from "@/lib/site-url";
import { scrubPublicTree } from "@/lib/public-text";
import {
  CONTACT_EMAIL,
  HOME_EXPERIENCE,
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/site";
import { PROJECTS, type Project } from "@/lib/work";

type Entity = Tables<"entities">;

interface JsonLdObject {
  "@context": "https://schema.org";
  "@type": string;
  [key: string]: unknown;
}

const SERVICE_SCHEMA_TYPES = new Set([
  "ProfessionalService",
  "Service",
  "Offer",
  "OfferCatalog",
]);

const SERVICE_PROPERTY_KEYS = [
  "offers",
  "hasOfferCatalog",
  "makesOffer",
  "price",
  "priceRange",
  "priceCurrency",
] as const;

function personId(siteUrl: string): string {
  return `${siteUrl.replace(/\/+$/, "")}/#person`;
}

function stripServiceProperties(node: JsonLdObject): JsonLdObject {
  for (const key of SERVICE_PROPERTY_KEYS) {
    delete node[key];
  }
  return node;
}

/**
 * Generate JSON-LD for a single entity.
 */
export function entityToJsonLd(entity: Entity): JsonLdObject {
  const schemaType = SERVICE_SCHEMA_TYPES.has(entity.schema_type)
    ? "CreativeWork"
    : entity.schema_type;

  const base: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: entity.name,
    description: entity.description,
    url: entity.url,
  };

  if (entity.schema_id) {
    base["@id"] = entity.schema_id;
  }

  if (entity.image_url) {
    base.image = entity.image_width && entity.image_height
      ? {
          "@type": "ImageObject",
          url: entity.image_url,
          width: entity.image_width,
          height: entity.image_height,
        }
      : entity.image_url;
  }

  if (entity.same_as?.length) {
    base.sameAs = entity.same_as;
  }

  if (entity.properties && typeof entity.properties === "object") {
    Object.assign(base, entity.properties);
  }

  if (entity.knows_about && typeof entity.knows_about === "object") {
    const knowsAbout = entity.knows_about;
    if (Array.isArray(knowsAbout) && knowsAbout.length > 0) {
      base.knowsAbout = knowsAbout;
    }
  }

  return scrubPublicTree(stripServiceProperties(base));
}

/**
 * Generate JSON-LD for an organization with its relationships.
 * Offer catalogs are omitted; related work is expressed as CreativeWork.
 */
export function organizationJsonLd(
  org: Entity,
  relationships: { predicate: string; object: Entity }[]
): JsonLdObject {
  const base = entityToJsonLd(org);

  const founder = relationships.find(
    (r) => r.predicate === "founder_of" || r.predicate === "founded_by"
  );
  if (founder) {
    base.founder = {
      "@type": "Person",
      name: founder.object.name,
      url: founder.object.url,
    };
  }

  return stripServiceProperties(base);
}

/**
 * Generate Article JSON-LD from a content object.
 */
export function articleJsonLd(content: Tables<"content_objects">, seoMeta?: Tables<"seo_meta"> | null): JsonLdObject {
  const ld: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": content.content_type === "case_study" ? "Article" : "BlogPosting",
    headline: content.title,
    description: content.excerpt || content.subtitle,
    datePublished: content.published_at,
    dateModified: content.updated_at,
  };

  const author = content.author_name?.trim();
  if (author && author.toLowerCase() !== "content agent") {
    ld.author = { "@type": "Person", name: author };
  }

  if (content.featured_image_url) {
    ld.image = content.featured_image_url;
  }

  if (seoMeta) {
    if (seoMeta.canonical_url) ld.mainEntityOfPage = seoMeta.canonical_url;
    if (seoMeta.target_keyword) {
      ld.keywords = [seoMeta.target_keyword, ...(seoMeta.secondary_keywords || [])].join(", ");
    }
  }

  ld.publisher = {
    "@type": "Person",
    name: "Chad Jordan",
    url: configuredSiteUrl(),
  };

  return scrubPublicTree(ld);
}

/**
 * Generate BreadcrumbList JSON-LD.
 */
export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function personJsonLd(siteUrl: string = configuredSiteUrl()): JsonLdObject {
  const site = siteUrl.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(site),
    name: "Chad Jordan",
    jobTitle: "Creative director",
    description: `${HOME_EXPERIENCE} Current focus: creative direction, design craft, applied AI, and repeatable creative systems.`,
    url: site,
    email: CONTACT_EMAIL,
    image: `${site}/media/about-chad-duotone.webp`,
    sameAs: [LINKEDIN_URL],
    address: {
      "@type": "PostalAddress",
      addressRegion: "Philadelphia region",
      addressCountry: "US",
    },
    nationality: ["United States", "Croatia"],
    knowsAbout: [
      "Creative direction",
      "Design craft",
      "Applied AI",
      "Creative systems",
      "Healthcare advertising",
    ],
    award: [
      "Webby National Honoree: Guitar Center Sessions (2012)",
      "Webby National Honoree: Guitar Center Podcast (2013)",
    ],
  };
}

export function creativeWorkJsonLd(
  project: Project,
  siteUrl: string = configuredSiteUrl()
): JsonLdObject {
  const site = siteUrl.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${site}${project.href}`,
    image: `${site}${project.leadImage}`,
    genre: project.classification,
    creator: {
      "@type": "Person",
      "@id": personId(site),
      name: "Chad Jordan",
      url: site,
    },
    about: project.role,
  };
}

export function portfolioJsonLd(siteUrl: string = configuredSiteUrl()): JsonLdObject[] {
  const site = siteUrl.replace(/\/+$/, "");
  return [
    websiteJsonLd(),
    personJsonLd(site),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site}${project.href}`,
        item: creativeWorkJsonLd(project, site),
      })),
    },
  ];
}

/**
 * Generate WebSite JSON-LD (for the homepage).
 */
export function websiteJsonLd(): JsonLdObject {
  const siteUrl = configuredSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Person",
      "@id": personId(siteUrl),
      name: "Chad Jordan",
      url: siteUrl,
    },
  };
}

/**
 * Serialize JSON-LD to a script tag string.
 */
export function jsonLdScript(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data);
}
