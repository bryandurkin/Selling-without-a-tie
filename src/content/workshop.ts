// Workshop landing page copy. Editable in the admin under "Workshop Page" (collection workshop, entry "selling-without-a-tie").
// These defaults are the approved copy from the Selling Without a Tie handoff (content/page-copy.md).
// If a field is left empty in the admin, the default below shows instead.
// Event details: an empty field hides its part of the details line. Never guess a value.

export const WORKSHOP_SLUG = "selling-without-a-tie";

export const WORKSHOP_DEFAULTS = {
	seo_title: "Selling Without a Tie | Free Workshop with Bryan Durkin",
	seo_description:
		"Use your expertise, your own voice, and a repeatable process to build authority, start sales conversations, and leave with your sales plan for 2027.",

	// Event details (shown in the hero line, joined with dots)
	event_date: "Friday, December 18, 2026",
	event_time: "11:00 AM ET",
	event_format: "Live on Zoom",
	event_duration: "90 minutes",
	seat_limit: "",

	// Registration. The GHL form (Springboard sub-account, "Selling Without a Tie - Dec 18 Registration")
	// is embedded in the closing section, and every "Reserve My Free Seat" button scrolls to it.
	// registration_url, if set, sends the buttons to an outside page instead.
	// With neither set, the buttons scroll to the closing section and a "registration opens soon" note shows.
	registration_form_id: "aEwoilQIZSOD2QdUzf7s",
	registration_form_host: "https://link.springboardcrm.com",
	registration_form_title: "Reserve your free seat",
	registration_url: "",
	registration_pending_note: "Registration opens soon. Check back here to reserve your seat.",
	cta_label: "Reserve My Free Seat",

	// 1. Hero
	hero_eyebrow: "Selling Without a Tie",
	hero_kicker: "A free workshop with Bryan Durkin",
	hero_title: "Give Your Knowledge",
	hero_title_accent: "a Job.",
	hero_subhead: "Your best sales advantage is what you already know. It's time to put it to work.",
	hero_text: [
		{ paragraph: "This workshop is for business owners and experts who know their business cold but hate feeling like a salesperson." },
		{
			paragraph:
				"Use your expertise, your own voice, and a repeatable process to build authority, start sales conversations, and keep opportunities moving.",
		},
	],
	hero_image: "/assets/photos/bryan-durkin.jpg",
	hero_image_alt: "Bryan Durkin, workshop host and founder of MVP Team Pro",

	// 2. Outcome
	outcome_title: "Leave with your sales plan",
	outcome_title_accent: "for 2027.",
	outcome_text:
		"Know who you'll go after, what you'll say, how you'll reach them, and how you'll follow through. You'll also decide who actually does the work, so the plan doesn't land back on your desk.",
	seat_limit_text: "Seats are limited to {seats}.",

	// 3. Plan
	plan_title: "What goes into your plan",
	plan_items: [
		{
			heading: "Your goals and priorities.",
			text: "What you want to achieve, which products or services you'll focus on, and the customers you want to reach.",
		},
		{
			heading: "Your authority and message.",
			text: "What you want to be known for, and how to turn your experience and examples into something buyers find when they look you up.",
		},
		{
			heading: "Your plan for starting conversations.",
			text: "How you'll use outreach, referrals, existing relationships, and useful content to connect with the right people.",
		},
		{
			heading: "Your follow-up process.",
			text: "What happens after someone responds, asks a question, requests a proposal, or says they're interested, so no opportunity goes quiet.",
		},
		{
			heading: "Who runs it.",
			text: "Quarterly priorities, weekly actions, and an honest look at what you should do yourself and what someone else should handle.",
		},
	],

	// 4. Attendee bonus
	bonus_eyebrow: "Bonus for attendees",
	bonus_title: "Free AI Visibility Leak Report",
	bonus_text:
		"Everyone who attends gets a free AI Visibility Leak Report. It shows what buyers find when they search for you on Google and in AI tools like ChatGPT, and where you're losing them.",
	bonus_image: "/assets/illustrations/ai-visibility-report.webp",

	// 5. About Bryan
	about_title: "About Bryan",
	about_text: [
		{
			paragraph:
				"Bryan Durkin started selling door to door at age 10 and has since sold more than $350 million in contracts. He wrote *Stuck on First: The 9 Positions of a Playoff Ready Business* and has built remote teams since 1997.",
		},
		{
			paragraph:
				"Today he runs MVP Team Pro, which handles outreach, follow-up, and the work owners never get to, and Authority Hub, which turns what a company already knows into content people can actually find.",
		},
	],

	// 6. Closing
	closing_lead: "You've spent years learning your business. Now put that experience to work bringing in business.",
	closing_title: "Bring your experience. Leave with your sales plan",
	closing_title_accent: "for 2027.",
};

export type Workshop = typeof WORKSHOP_DEFAULTS;
