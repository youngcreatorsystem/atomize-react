"use client";
import e from "clsx";
import { Button as t } from "../Button/Button.js";
import { Divider as n } from "../Divider/Divider.js";
import { dayKey as r, isSameMonth as i, monthWeeks as a, toISODate as o } from "./dates.js";
import s from "./DatePicker.module.css.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/DatePicker/MonthGrid.tsx
function u({ month: u, labelledBy: d, weekStartsOn: f, size: p, multiselectable: m, divider: h, formatters: g, getDayState: _, onDayClick: v, onDayKeyDown: y }) {
	let b = a(u, f), [x = []] = b;
	return /* @__PURE__ */ l("div", {
		role: "grid",
		"aria-labelledby": d,
		"aria-multiselectable": m || void 0,
		className: s.grid,
		children: [
			/* @__PURE__ */ c("div", {
				role: "row",
				className: s.weekdays,
				children: x.map((e) => /* @__PURE__ */ c("div", {
					role: "columnheader",
					"aria-label": g.weekdayLong(e),
					className: s.weekday,
					children: g.weekdayNarrow(e)
				}, e.getDay()))
			}),
			h ? /* @__PURE__ */ c(n, {
				decorative: !0,
				ends: "rounded"
			}) : null,
			/* @__PURE__ */ c("div", {
				role: "rowgroup",
				className: s.weeks,
				children: b.map((n) => /* @__PURE__ */ c("div", {
					role: "row",
					className: s.week,
					children: n.map((n) => {
						let a = g.fullDate(n), l = g.dayNumber(n);
						if (!i(n, u)) return /* @__PURE__ */ c("div", {
							role: "gridcell",
							className: s.cell,
							children: /* @__PURE__ */ c(t, {
								variant: "quaternary",
								size: p,
								className: s.day,
								"aria-label": a,
								disabled: !0,
								children: l
							})
						}, r(n));
						let d = _(n);
						return /* @__PURE__ */ c("div", {
							role: "gridcell",
							"aria-selected": d.selected,
							className: e(s.cell, d.range === "start" && s.rangeStart, d.range === "end" && s.rangeEnd),
							children: /* @__PURE__ */ c(t, {
								variant: d.range === "middle" ? "primary-light" : d.selected ? "primary" : "quaternary",
								size: p,
								className: e(s.day, d.range === "middle" && s.dayInRange),
								tabIndex: d.tabStop ? 0 : -1,
								"aria-label": a,
								"aria-current": d.today ? "date" : void 0,
								"aria-pressed": d.selected,
								"aria-disabled": d.unavailable || void 0,
								"data-date": o(n),
								onClick: () => v(n),
								onKeyDown: (e) => y(e, n),
								children: l
							})
						}, r(n));
					})
				}, r(n[0] ?? u)))
			})
		]
	});
}
export { u as MonthGrid };

//# sourceMappingURL=MonthGrid.js.map