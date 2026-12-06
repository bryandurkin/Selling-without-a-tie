// The one public address of the site. Canonical tags, the sitemap and robots.txt all use it.
export const SITE_URL = "https://sellingwithoutatie.com";

// Only the real domain is open to search engines, and only once LAUNCHED is true.
// Until then every address (including sellingwithoutatie.com) gets noindex and a robots.txt that blocks everything.
// Flip LAUNCHED to true when the event details and registration form are final.
export const LAUNCHED = false;
export const isProductionHost = (url: URL) => LAUNCHED && (url.hostname === "sellingwithoutatie.com" || url.hostname === "www.sellingwithoutatie.com");

// Public pages listed in the sitemap (blog posts are added automatically).
export const SITEMAP_PATHS = ["/", "/blog"];
