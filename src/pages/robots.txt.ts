import type { APIRoute } from "astro";
import { SITE_URL, isProductionHost } from "../utils/site-url";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
	const body = isProductionHost(url)
		? `User-agent: *\nAllow: /\nDisallow: /_emdash/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
		: `# Preview copy of the site. Not for search engines.\nUser-agent: *\nDisallow: /\n`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
