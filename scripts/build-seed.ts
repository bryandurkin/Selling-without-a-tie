// Builds seed/seed.json (EmDash schema plus starter content) from the defaults in src/content/.
// Run after changing a defaults file:  npm run seed
import { writeFileSync } from "node:fs";
import { WORKSHOP_DEFAULTS, WORKSHOP_SLUG } from "../src/content/workshop.ts";
import { SITE_DEFAULTS, SITE_INFO_SLUG, HEADER_MENU, FOOTER_MENU } from "../src/content/site.ts";

// Friendlier admin labels where the field name alone is unclear.
const LABELS: Record<string, string> = {
	seo_title: "Browser tab and search title",
	seo_description: "Search and share description",
	event_date: "Event date (shown as typed, e.g. Friday, December 18, 2026)",
	event_time: "Start time with ET (e.g. 11:00 AM ET)",
	event_format: "Format (e.g. Live on Zoom)",
	event_duration: "Duration (e.g. 90 minutes)",
	seat_limit: "Seat limit (number only; leave empty to hide the seats line)",
	seat_limit_text: "Seats line ({seats} is replaced by the seat limit)",
	registration_form_id: "GHL form ID (embedded in the closing section; every Reserve button scrolls to it)",
	registration_form_host: "GHL form address (white-label domain)",
	registration_form_title: "Heading above the registration form",
	registration_url: "Outside registration page (only if not using the embedded GHL form)",
	registration_pending_note: "Note shown while no registration link is set",
	cta_label: "Button label (all Reserve buttons)",
	hero_title_accent: "Hero title, blue part",
	outcome_title_accent: "Outcome title, blue part",
	closing_title_accent: "Closing title, blue part",
	hero_image: "Hero portrait path",
	bonus_image: "Bonus illustration path",
	about_text: "About paragraphs (*asterisks* make italics)",
};
const label = (slug: string) => LABELS[slug] ?? slug.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function fieldFor(slug: string, value: unknown) {
	if (Array.isArray(value)) {
		const sample = (value[0] ?? {}) as Record<string, unknown>;
		return {
			slug,
			label: label(slug),
			type: "repeater",
			validation: { subFields: Object.entries(sample).map(([k, v]) => ({ slug: k, label: label(k), type: typeof v === "string" && v.length > 80 ? "text" : "string" })) },
		};
	}
	return { slug, label: label(slug), type: typeof value === "string" && value.length > 80 ? "text" : "string" };
}
const singletonFields = (defaults: Record<string, unknown>) => Object.entries(defaults).map(([k, v]) => fieldFor(k, v));

const block = (text: string, style = "normal") => ({ _type: "block", style, children: [{ _type: "span", text }] });
const w = WORKSHOP_DEFAULTS;

const seed = {
	$schema: "https://emdashcms.com/seed.schema.json",
	version: "1",
	meta: { name: "Selling Without a Tie", description: "Free workshop landing page and blog", author: "MVP Team Pro" },
	settings: { title: SITE_DEFAULTS.site_name, tagline: "Give Your Knowledge a Job." },
	collections: [
		{ slug: "site_info", label: "Site Settings", labelSingular: "Site Settings", supports: ["drafts", "revisions"], fields: singletonFields(SITE_DEFAULTS) },
		{
			slug: "workshop",
			label: "Workshop Page",
			labelSingular: "Workshop Page",
			supports: ["drafts", "revisions"],
			fields: [{ slug: "title", label: "Title (admin only)", type: "string", required: true }, ...singletonFields(WORKSHOP_DEFAULTS)],
		},
		{
			slug: "posts",
			label: "Blog Posts",
			labelSingular: "Blog Post",
			supports: ["drafts", "revisions", "search", "seo"],
			fields: [
				{ slug: "title", label: "Title", type: "string", required: true, searchable: true },
				{ slug: "featured_image", label: "Featured image", type: "image" },
				{ slug: "excerpt", label: "Short summary", type: "text" },
				{ slug: "content", label: "Content", type: "portableText", searchable: true },
			],
		},
	],
	menus: [{ name: "primary", label: "Header menu", items: HEADER_MENU.map((i) => ({ type: "custom", label: i.label, url: i.url })) }, { name: "footer", label: "Footer menu", items: FOOTER_MENU.map((i) => ({ type: "custom", label: i.label, url: i.url, ...(i.target ? { target: i.target } : {}) })) }],
	content: {
		site_info: [{ id: "site-main", slug: SITE_INFO_SLUG, status: "published", data: SITE_DEFAULTS }],
		workshop: [{ id: "workshop-main", slug: WORKSHOP_SLUG, status: "published", data: { title: "Selling Without a Tie", ...WORKSHOP_DEFAULTS } }],
		// Starter post: only wording already approved for the landing page.
		posts: [
			{
				id: "post-workshop-announced",
				slug: "give-your-knowledge-a-job",
				status: "published",
				data: {
					title: "Give Your Knowledge a Job: a free workshop with Bryan Durkin",
					excerpt: `${w.hero_subhead} Join Selling Without a Tie on ${w.event_date} and leave with your sales plan for 2027.`,
					content: [
						block(w.hero_subhead),
						block(w.hero_text[0].paragraph),
						block("Leave with your sales plan for 2027", "h2"),
						block(w.outcome_text),
						block(w.plan_title, "h2"),
						...w.plan_items.map((p) => block(`${p.heading} ${p.text}`)),
						block(w.bonus_eyebrow, "h2"),
						block(w.bonus_text),
						block("When", "h2"),
						block([w.event_date, w.event_time, w.event_format, w.event_duration].filter(Boolean).join(" · ")),
					],
				},
			},
		],
	},
};

writeFileSync(new URL("../seed/seed.json", import.meta.url), JSON.stringify(seed, null, "\t") + "\n");
console.log("Wrote seed/seed.json");
