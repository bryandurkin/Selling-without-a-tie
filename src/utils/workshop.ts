import type { Workshop } from "../content/workshop";

/**
 * Where every "Reserve My Free Seat" button goes.
 * With a registration link set in the admin, that link. Without one, the closing section of the
 * landing page, where a "registration opens soon" note shows. No button ever pretends to register anyone.
 */
export function reserveLink(registrationUrl: string, onLandingPage: boolean) {
	const url = registrationUrl.trim();
	if (url) return url;
	return onLandingPage ? "#register" : "/#register";
}

/** The hero details line: date · time · format · duration. Empty fields are left out. */
export function eventDetails(w: Pick<Workshop, "event_date" | "event_time" | "event_format" | "event_duration">) {
	return [w.event_date, w.event_time, w.event_format, w.event_duration].map((s) => s.trim()).filter(Boolean);
}

/** "Seats are limited to {seats}." with the real number, or nothing when no seat limit is set. */
export function seatLine(template: string, seats: string) {
	const n = seats.trim();
	return n ? template.replace("{seats}", n) : "";
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain text from the admin, with *asterisks* around a phrase shown in italics (used for the book title). */
export function inline(text: string) {
	return escape(text).replace(/\*([^*]+)\*/g, "<em>$1</em>");
}
