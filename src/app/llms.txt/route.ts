import { configuredSiteUrl } from "@/lib/site-url";
import { PROJECTS } from "@/lib/work";
import { CONTACT_EMAIL, HOME_HEADLINE, HOME_SUPPORTING, LINKEDIN_URL, SITE_NAME } from "@/lib/site";

export function GET() {
  const site = configuredSiteUrl();
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${HOME_HEADLINE}`,
    "",
    HOME_SUPPORTING,
    "",
    "Chad Jordan is a creative professional working across creative direction, applied AI, and repeatable systems.",
    "",
    "## Pages",
    "",
    `- [Home](${site}/)`,
    `- [Work](${site}/work)`,
    `- [About](${site}/about)`,
    `- [Contact](${site}/contact)`,
    "",
    "## Work",
    "",
    ...PROJECTS.map((project) => `- [${project.title}](${site}${project.href}): ${project.classification}. ${project.summary}`),
    "",
    "## Contact",
    "",
    `- Email: ${CONTACT_EMAIL}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
