import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_URL, SITEMAP_PATHS } from "../utils/site-url";

export const prerender = false;

export const GET: APIRoute = async () => {
	const urls = SITEMAP_PATHS.map((path) => ({ loc: SITE_URL + path, lastmod: null as string | null }));
	try {
		const { entries } = await getEmDashCollection("posts", { limit: 1000 } as never);
		for (const post of entries ?? []) {
			const p = post as { slug?: string; id: string; data?: { updatedAt?: string }; updatedAt?: string };
			const when = p.updatedAt ?? p.data?.updatedAt;
			urls.push({ loc: `${SITE_URL}/blog/${p.slug ?? p.id}`, lastmod: when ? new Date(when).toISOString().slice(0, 10) : null });
		}
	} catch {
		// No posts yet: the sitemap still lists every page.
	}
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
		.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
		.join("\n")}\n</urlset>\n`;
	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
