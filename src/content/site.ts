// Site-wide links and text. Editable in the admin under "Site Settings" (collection site_info, entry "main").

export const SITE_INFO_SLUG = "main";

export const SITE_DEFAULTS = {
	site_name: "Selling Without a Tie",
	footer_blurb: "A free workshop with Bryan Durkin, presented by MVP Team Pro.",
	copyright: "© 2026 MVP Team Pro and MVP Associates, LLC. All rights reserved.",
	blog_title: "Selling Without a Tie Blog",
	blog_intro: "Ideas on using what you already know to build authority, start sales conversations, and keep opportunities moving.",
};

export type SiteInfo = typeof SITE_DEFAULTS;

export interface MenuLink {
	label: string;
	url: string;
	target?: string | null;
}

// Header links, shown next to the logo. Used until a "primary" menu is created in the admin.
export const HEADER_MENU: MenuLink[] = [
	{ label: "Workshop", url: "/" },
	{ label: "Blog", url: "/blog" },
];

// Used until the "footer" menu is filled in the admin.
export const FOOTER_MENU: MenuLink[] = [
	{ label: "Workshop", url: "/" },
	{ label: "Blog", url: "/blog" },
	{ label: "MVP Team Pro", url: "https://mvpteampro.com", target: "_blank" },
];
