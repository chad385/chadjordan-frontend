/**
 * llms.txt Generator
 * Plain-language site guide for LLMs. See: https://llmstxt.org/
 *
 * Facts come from the public portfolio: homepage, About, case studies,
 * and src/lib/track-record.ts. Offers, pricing, and retired studio pages
 * are omitted on purpose.
 */

import { PROJECTS } from "@/lib/work";
import { TRACK_RECORD } from "@/lib/track-record";
import {
  CONTACT_EMAIL,
  HOME_EXPERIENCE,
  HOME_HEADLINE,
  HOME_SUPPORTING,
  LINKEDIN_URL,
  RESUME_PDF_HREF,
  SITE_NAME,
} from "@/lib/site";

const ABOUT_BIO =
  "Chad Jordan is a creative director and hands-on designer with more than twenty years of experience. He has worked in branding, advertising, retail and music, in Washington, DC, Fort Lauderdale, New York, Phoenix, California, Miami and Chicago, and has spent more than a decade in healthcare advertising. He designs identity, typography, editorial layouts and packaging by hand in Adobe Creative Suite. He and his wife co-founded Peace Love Pickles, a sandwich business in New Jersey, and built CSG PRO, a tool for creating consistent sets of AI images, and Clip Factory, a tool for turning still images into films. He holds dual U.S. and Croatian citizenship.";

const CONFIDENTIALITY =
  "Much of Chad Jordan's healthcare advertising work is confidential and cannot be shown publicly. His independent projects show how he works today and were not commissioned by clients.";

/**
 * Generate the full llms.txt content.
 * `siteUrl` must be the public origin (never localhost).
 */
export function generateLlmsTxt(siteUrl: string): string {
  const SITE_URL = siteUrl.replace(/\/+$/, "");
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push("");
  lines.push(`> ${HOME_HEADLINE}`);
  lines.push("");
  lines.push(HOME_EXPERIENCE);
  lines.push("");
  lines.push(HOME_SUPPORTING);
  lines.push("");
  lines.push(ABOUT_BIO);
  lines.push("");
  lines.push(CONFIDENTIALITY);
  lines.push("");

  lines.push("## Pages");
  lines.push("");
  lines.push(`- [Home](${SITE_URL}/): Introduction to Chad Jordan, his creative direction, applied AI work and traditional design. Selected work and track record.`);
  lines.push(`- [Work](${SITE_URL}/work): Five projects, with Chad's account of how he approached each one.`);
  for (const project of PROJECTS) {
    lines.push(`- [${project.title}](${SITE_URL}${project.href}): ${project.classification}.`);
  }
  lines.push(`- [About](${SITE_URL}/about): Biography, areas of work (creative direction, design craft, applied AI and healthcare advertising), and public track record.`);
  lines.push(`- [Contact](${SITE_URL}/contact): Email, LinkedIn, and résumé.`);
  lines.push(`- [Résumé (PDF)](${SITE_URL}${RESUME_PDF_HREF}): Chad Jordan résumé.`);
  lines.push("");

  lines.push("## Work");
  lines.push("");
  for (const project of PROJECTS) {
    lines.push(`### ${project.index} ${project.title}`);
    lines.push("");
    lines.push(`- URL: ${SITE_URL}${project.href}`);
    lines.push(`- Classification: ${project.classification}`);
    lines.push(`- Role: ${project.role}`);
    lines.push(`- Scope: ${project.scope}`);
    lines.push(`- Summary: ${project.summary}`);
    lines.push("");
  }

  lines.push("## Track record");
  lines.push("");
  for (const item of TRACK_RECORD) {
    lines.push(`- **${item.title}**: ${item.body}`);
  }
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  lines.push(`- Email: ${CONTACT_EMAIL}`);
  lines.push(`- LinkedIn: ${LINKEDIN_URL}`);
  lines.push(`- Résumé: ${SITE_URL}${RESUME_PDF_HREF}`);
  lines.push(`- Website: ${SITE_URL}`);
  lines.push("");

  return lines.join("\n");
}
