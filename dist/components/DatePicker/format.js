"use client";
// src/components/DatePicker/format.ts
function e(e) {
	let t = (t) => new Intl.DateTimeFormat(e, {
		calendar: "gregory",
		...t
	}), n = t({
		month: "long",
		year: "numeric"
	}), r = t({ weekday: "narrow" }), i = t({ weekday: "long" }), a = t({ month: "short" }), o = t({ day: "numeric" }), s = t({
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	});
	return {
		monthTitle: (e) => n.format(e),
		monthTitleSegments: (e) => {
			let t = [[]], r = (e) => t[t.length - 1]?.push(e);
			for (let i of n.formatToParts(e)) i.type === "literal" ? i.value.split(/\s+/).forEach((e, n) => {
				n > 0 && t.push([]), e && r({
					type: "year",
					text: e
				});
			}) : r({
				type: i.type === "month" ? "month" : "year",
				text: i.value
			});
			return t.filter((e) => e.length > 0);
		},
		weekdayNarrow: (e) => r.format(e),
		weekdayLong: (e) => i.format(e),
		monthShort: (e) => a.format(e),
		dayNumber: (e) => o.formatToParts(e).find((e) => e.type === "day")?.value ?? String(e.getDate()),
		fullDate: (e) => s.format(e)
	};
}
export { e as createFormatters };

//# sourceMappingURL=format.js.map