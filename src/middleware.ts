import { defineMiddleware } from "astro:middleware";
import { isProductionHost } from "./utils/site-url";

// Search engines: preview and workers.dev addresses are never indexed, and neither is the real
// domain until LAUNCHED is set in src/utils/site-url.ts.
// www.sellingwithoutatie.com sends visitors to the main address so there is one copy of every page.
export const onRequest = defineMiddleware(async (context, next) => {
	if (context.url.hostname === "www.sellingwithoutatie.com") {
		const target = new URL(context.url);
		target.hostname = "sellingwithoutatie.com";
		return Response.redirect(target.toString(), 301);
	}
	const response = await next();
	if (!isProductionHost(context.url)) response.headers.set("X-Robots-Tag", "noindex, nofollow");
	return response;
});
