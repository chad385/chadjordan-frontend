import { configuredSiteUrl } from "@/lib/site-url";
import { generateLlmsTxt } from "@/lib/schema/llms-txt";

export function GET() {
  return new Response(generateLlmsTxt(configuredSiteUrl()), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
