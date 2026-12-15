"use client";
import { Fragment as e } from "react";
import { IconChevronLeft as t, IconChevronRight as n } from "../../icons/generated/icons.js";
import { IconButton as r } from "../IconButton/IconButton.js";
import i from "./DatePicker.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/DatePicker/MonthHeader.tsx
function s({ id: s, segments: c, previousLabel: l, nextLabel: u, canPrevious: d, canNext: f, onPrevious: p, onNext: m }) {
	return /* @__PURE__ */ o("div", {
		className: i.header,
		children: [
			/* @__PURE__ */ a(r, {
				variant: "tertiary",
				size: "sm",
				"aria-label": l,
				disabled: !d,
				onClick: p,
				children: /* @__PURE__ */ a(t, { className: i.chevron })
			}),
			/* @__PURE__ */ a("div", {
				id: s,
				className: i.title,
				children: c.map((t, n) => /* @__PURE__ */ o(e, { children: [n > 0 ? " " : null, /* @__PURE__ */ a("span", {
					className: i.titleSegment,
					children: t.map((e, t) => /* @__PURE__ */ a("span", {
						className: e.type === "month" ? i.titleMonth : i.titleYear,
						children: e.text
					}, t))
				})] }, n))
			}),
			/* @__PURE__ */ a(r, {
				variant: "tertiary",
				size: "sm",
				"aria-label": u,
				disabled: !f,
				onClick: m,
				children: /* @__PURE__ */ a(n, { className: i.chevron })
			})
		]
	});
}
export { s as MonthHeader };

//# sourceMappingURL=MonthHeader.js.map