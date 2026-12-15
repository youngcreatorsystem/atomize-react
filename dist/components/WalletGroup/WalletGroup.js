"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { flattenChildren as n } from "../ButtonGroup/flattenChildren.js";
import r from "./WalletGroup.module.css.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/WalletGroup/WalletGroup.tsx
var a = [
	"xxs",
	"xs",
	"icon"
], o = 4, s = e(function({ size: e = "xs", className: a, children: s, ...c }, l) {
	let u = n(s), d = !!(c["aria-label"] ?? c["aria-labelledby"]);
	return /* @__PURE__ */ i("span", {
		ref: l,
		role: d ? "group" : void 0,
		className: t(r.root, r[e], a),
		...c,
		children: e === "icon" ? u.slice(0, o) : u
	});
});
export { s as WalletGroup, a as walletGroupSizes };

//# sourceMappingURL=WalletGroup.js.map