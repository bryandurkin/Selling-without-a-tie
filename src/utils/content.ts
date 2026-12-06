import { getEmDashCollection, getEmDashEntry } from "emdash";

/**
 * Pages read their text from EmDash, with the approved copy in src/content/ as the fallback.
 * Any field left empty in the admin shows the default instead, so the site never renders blank.
 */

function pick<T>(value: T | null | undefined, fallback: T): T {
	if (value === null || value === undefined) return fallback;
	if (typeof value === "string" && value.trim() === "") return fallback;
	if (Array.isArray(value) && value.length === 0) return fallback;
	if (Array.isArray(value) && Array.isArray(fallback)) return fillNewValues(value, fallback) as T;
	return value;
}

type Row = Record<string, unknown>;
const isRow = (v: unknown): v is Row => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * A list saved in the admin before a new value existed (for example a card saved before cards had
 * an illustration) has no place for that value yet. Each saved item takes such a value from the
 * matching default, so a new value shows on the site as soon as the code is deployed, with no
 * content update needed. Only values the saved item has never had are filled: anything an editor
 * has set, including a value they emptied on purpose, is left exactly as saved.
 * Items match by position when the list still has its original length, otherwise by heading.
 */
function fillNewValues(saved: unknown[], defaults: unknown[]): unknown[] {
	if (!saved.every(isRow) || !defaults.every(isRow)) return saved;
	const sameLength = saved.length === defaults.length;
	return (saved as Row[]).map((item, i) => {
		const match = sameLength ? (defaults[i] as Row) : (defaults as Row[]).find((d) => d.heading !== undefined && d.heading === item.heading);
		if (!match) return item;
		const added = Object.fromEntries(Object.entries(match).filter(([key]) => !(key in item)));
		return Object.keys(added).length ? { ...added, ...item } : item;
	});
}

export type CacheHint = Parameters<NonNullable<App.Locals["cache"]>["set"]>[0] | undefined;

/** One entry that holds a whole page or set of settings (for example the Home Page entry "home"). */
export async function getSingleton<T extends Record<string, unknown>>(collection: string, slug: string, defaults: T) {
	let entry: { data?: Record<string, unknown>; edit?: unknown } | null = null;
	let cacheHint: unknown;
	try {
		const result = await getEmDashEntry(collection as never, slug);
		entry = result.entry as typeof entry;
		cacheHint = result.cacheHint;
	} catch {
		// Collection not created yet (fresh database). Fall back to defaults.
	}
	const data = (entry?.data ?? {}) as Partial<T>;
	const merged = Object.fromEntries(
		(Object.keys(defaults) as (keyof T)[]).map((key) => [key, pick(data[key] as never, defaults[key] as never)]),
	) as T;
	// Spread onto elements so a logged-in editor can click to edit (empty when not available).
	const edit = (entry?.edit ?? {}) as Record<string, Record<string, string>>;
	return { data: merged, edit, cacheHint };
}

/** Every published entry in a collection, or the defaults if there are none yet. */
export async function getList<T>(collection: string, defaults: T[], orderBy: Record<string, "asc" | "desc"> = { sort_order: "asc" }) {
	try {
		const { entries, cacheHint } = await getEmDashCollection(collection as never, { orderBy, limit: 50 });
		if (entries.length) return { items: entries.map((e) => e.data as T), cacheHint };
	} catch {
		// Collection not created yet.
	}
	return { items: defaults, cacheHint: undefined };
}
