"use client";
import { forwardRef as e } from "react";
import { ArtMark as t } from "../../assets/ArtMark.js";
import { tokenArt as n } from "../../assets/generated/web3.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Token/Token.tsx
var i = Object.keys(n), a = e(function({ name: e, ...i }, a) {
	return /* @__PURE__ */ r(t, {
		ref: a,
		art: n[e],
		...i
	});
});
export { a as Token, i as tokenNames };

//# sourceMappingURL=Token.js.map