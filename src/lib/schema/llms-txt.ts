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
  "Chad Jordan is a creative director and hands-on designer with more than two decades of experience spanning consumer brands, retail, music and healthcare advertising, including more than a decade in the healthcare industry. His background is rooted in traditional creative development, art direction and visual storytelling, with a current focus on applied AI, creative systems and emerging technology. He is an advanced, hands-on traditional designer: identity, typography, layout, editorial, and packaging. That work includes monthly Guitar Center magalogs, a 200+ SKU packaging rebrand at VMR Products, and the Peace Love Pickles identity, built by hand in Adobe Creative Suite. Alongside agency work, he builds independent creative systems and develops projects that explore new approaches to creative development, production and digital experiences. He is based in the Philadelphia region and holds dual U.S. and Croatian citizenship.";

const CONFIDENTIALITY =
  "Selected professional healthcare advertising work is not publicly displayed due to confidentiality obligations. Independent projects show creative capabilities, methods, and current areas of exploration. They are not presented as commissioned client work.";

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
  lines.push(`- [Home](${SITE_URL}/): Creative direction, applied AI, and repeatable systems. Selected work and track record.`);
  lines.push(`- [Work](${SITE_URL}/work): Five projects. Each case names the problem, the role, and the evidence.`);
  for (const project of PROJECTS) {
    lines.push(`- [${project.title}](${SITE_URL}${project.href}): ${project.classification}.`);
  }
  lines.push(`- [About](${SITE_URL}/about): Biography, focus (creative direction, design craft, applied AI, healthcare craft, independent systems), and public track record.`);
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
