import { defineMiddleware } from "astro:middleware";
import { isProductionHost } from "./utils/site-url";

// Search engines: preview and workers.dev addresses are never indexed, and neither is the real
// domain until LAUNCHED is set in src/utils/site-url.ts.
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	if (!isProductionHost(context.url)) response.headers.set("X-Robots-Tag", "noindex, nofollow");
	return response;
});
