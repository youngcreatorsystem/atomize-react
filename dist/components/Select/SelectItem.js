"use client";
import { forwardRef as e } from "react";
import { Select as t } from "radix-ui";
import { ListItem as n } from "../ListItem/ListItem.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Select/SelectItem.tsx
var i = e(function({ value: e, disabled: i = !1, textValue: a, className: o, children: s, ...c }, l) {
	return /* @__PURE__ */ r(t.Item, {
		asChild: !0,
		value: e,
		disabled: i,
		textValue: a,
		children: /* @__PURE__ */ r(n, {
			ref: l,
			variant: "menu",
			interactive: !0,
			className: o,
			...c,
			children: /* @__PURE__ */ r(t.ItemText, { children: s })
		})
	});
});
export { i as SelectItem };

//# sourceMappingURL=SelectItem.js.map