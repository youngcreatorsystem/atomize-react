"use client";
import { useId as e } from "react";
import t from "clsx";
import { HintLabel as n } from "../HintLabel/HintLabel.js";
import { InputLabel as r } from "../InputLabel/InputLabel.js";
import i from "./fieldFrame.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/TextField/fieldFrame.tsx
var s = (e) => e != null && e !== !1 && e !== "", c = (...e) => e.filter(Boolean).join(" ") || void 0;
function l({ id: t, hint: n, hintSupportText: r, error: i, describedBy: a, errorMessage: o }) {
	let l = e(), u = s(i), d = u || s(n) || s(r) ? `${l}-${u ? "error" : "hint"}` : void 0;
	return {
		controlId: t ?? `${l}-control`,
		labelId: `${l}-label`,
		messageId: d,
		hasError: u,
		describedBy: c(a, d),
		errorMessage: u ? d : o
	};
}
function u({ wiring: e, label: c, labelSupportText: l, labelIcon: u, labelSize: d = "md", hint: f, hintSupportText: p, hintIcon: m, hintSize: h = "md", error: g, disabled: _, className: v, style: y, hintClassName: b, children: x }) {
	return /* @__PURE__ */ o("div", {
		className: t(i.root, v),
		style: y,
		children: [
			s(c) ? /* @__PURE__ */ a(r, {
				id: e.labelId,
				htmlFor: e.controlId,
				size: d,
				supportText: l,
				icon: u,
				disabled: _,
				children: c
			}) : null,
			x,
			e.messageId ? /* @__PURE__ */ a(n, {
				id: e.messageId,
				size: h,
				tone: e.hasError ? "danger" : "default",
				supportText: p,
				icon: m,
				disabled: _,
				className: b,
				children: e.hasError ? g : f
			}, e.messageId) : null
		]
	});
}
export { u as FieldFrame, l as useFieldWiring };

//# sourceMappingURL=fieldFrame.js.map