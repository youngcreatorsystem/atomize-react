"use client";
import { useId as e } from "react";
import t from "clsx";
import { HintLabel as n } from "../HintLabel/HintLabel.js";
import { InputLabel as r } from "../InputLabel/InputLabel.js";
import { IconAlert as i } from "../../icons/generated/icons.js";
import a from "./fieldFrame.module.css.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/TextField/fieldFrame.tsx
var c = (e) => e != null && e !== !1 && e !== "", l = (...e) => e.filter(Boolean).join(" ") || void 0;
function u({ id: t, hint: n, hintSupportText: r, error: i, describedBy: a, errorMessage: o }) {
	let s = e(), u = c(i), d = u || c(n) || c(r) ? `${s}-${u ? "error" : "hint"}` : void 0;
	return {
		controlId: t ?? `${s}-control`,
		labelId: `${s}-label`,
		messageId: d,
		hasError: u,
		describedBy: l(a, d),
		errorMessage: u ? d : o
	};
}
function d({ wiring: e, label: l, labelSupportText: u, labelIcon: d, labelSize: f = "md", hint: p, hintSupportText: m, hintIcon: h, hintSize: g = "md", error: _, disabled: v, className: y, style: b, hintClassName: x, children: S }) {
	return /* @__PURE__ */ s("div", {
		className: t(a.root, y),
		style: b,
		children: [
			c(l) ? /* @__PURE__ */ o(r, {
				id: e.labelId,
				htmlFor: e.controlId,
				size: f,
				supportText: u,
				icon: d,
				disabled: v,
				children: l
			}) : null,
			S,
			e.messageId ? /* @__PURE__ */ o(n, {
				id: e.messageId,
				size: g,
				tone: e.hasError ? "danger" : "default",
				supportText: m,
				icon: h ?? (e.hasError ? /* @__PURE__ */ o(i, {}) : void 0),
				disabled: v,
				className: x,
				children: e.hasError ? _ : p
			}, e.messageId) : null
		]
	});
}
export { d as FieldFrame, u as useFieldWiring };

//# sourceMappingURL=fieldFrame.js.map