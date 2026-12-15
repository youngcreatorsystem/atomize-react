"use client";
// src/components/DatePicker/dates.ts
function e(e, t, n) {
	let r = /* @__PURE__ */ new Date(0);
	return r.setFullYear(e, t, n), r.setHours(0, 0, 0, 0), r;
}
var t = (t) => e(t.getFullYear(), t.getMonth(), t.getDate()), n = (e) => e.getFullYear() * 1e4 + (e.getMonth() + 1) * 100 + e.getDate(), r = (e, t) => n(e) - n(t), i = (e, t) => !!e && !!t && n(e) === n(t), a = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth(), o = (t) => e(t.getFullYear(), t.getMonth(), 1), s = (t, n) => e(t, n + 1, 0).getDate(), c = (t, n) => e(t.getFullYear(), t.getMonth(), t.getDate() + n);
function l(t, n) {
	let r = e(t.getFullYear(), t.getMonth() + n, 1), i = Math.min(t.getDate(), s(r.getFullYear(), r.getMonth()));
	return e(r.getFullYear(), r.getMonth(), i);
}
var u = (e, t) => l(e, t * 12), d = (e, t) => (t.getFullYear() - e.getFullYear()) * 12 + (t.getMonth() - e.getMonth()), f = (e, t) => c(e, -((e.getDay() - t + 7) % 7)), p = (e, t) => c(f(e, t), 6);
function m(t, n) {
	let i = t.getFullYear(), a = t.getMonth(), o = e(i, a, s(i, a)), l = [], u = f(e(i, a, 1), n);
	for (; r(u, o) <= 0;) {
		let e = u;
		l.push(Array.from({ length: 7 }, (t, n) => c(e, n))), u = c(u, 7);
	}
	return l;
}
function h(e, n, i) {
	return n && r(e, n) < 0 ? t(n) : i && r(e, i) > 0 ? t(i) : e;
}
var g = (e, t) => String(e).padStart(t, "0"), _ = (e) => `${g(e.getFullYear(), 4)}-${g(e.getMonth() + 1, 2)}-${g(e.getDate(), 2)}`;
function v(e) {
	try {
		let t = new Intl.Locale(e ?? new Intl.DateTimeFormat().resolvedOptions().locale), n = (t.getWeekInfo?.() ?? t.weekInfo)?.firstDay;
		if (typeof n == "number" && n >= 1 && n <= 7) return n % 7;
	} catch {}
	return 0;
}
function y(t) {
	let n = new Intl.DateTimeFormat(t, {
		calendar: "gregory",
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	}).formatToParts(e(2e3, 0, 1)).map((e) => e.type).filter((e) => e === "day" || e === "month" || e === "year");
	return n.length === 3 && new Set(n).size === 3 ? n : [
		"day",
		"month",
		"year"
	];
}
function b(e, t) {
	let n = {
		day: g(e.getDate(), 2),
		month: g(e.getMonth() + 1, 2),
		year: g(e.getFullYear(), 4)
	};
	return t.map((e) => n[e]).join(" / ");
}
function x(t, n) {
	let r = t.match(/\d+/g);
	if (!r || r.length !== 3 || /[^\d\s./\-–—]/.test(t)) return null;
	let i = (e) => r[n.indexOf(e)] ?? "";
	if (i("year").length !== 4 || i("month").length > 2 || i("day").length > 2) return null;
	let a = Number(i("year")), o = Number(i("month")), c = Number(i("day"));
	return o < 1 || o > 12 || c < 1 || c > s(a, o - 1) ? null : e(a, o - 1, c);
}
export { c as addDays, l as addMonths, u as addYears, h as clampDay, r as compareDays, e as createDay, y as dateFieldOrder, n as dayKey, s as daysInMonth, p as endOfWeek, b as formatDateField, i as isSameDay, a as isSameMonth, v as localeWeekStart, d as monthDiff, m as monthWeeks, x as parseDateField, t as startOfDay, o as startOfMonth, f as startOfWeek, _ as toISODate };

//# sourceMappingURL=dates.js.map