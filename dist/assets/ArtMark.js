import { forwardRef as e } from "react";
import t from "clsx";
import n from "./ArtMark.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/assets/ArtMark.tsx
var i = e(function({ art: e, size: i, label: a, className: o, style: s, ...c }, l) {
	let u = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : i;
	return /* @__PURE__ */ r("span", {
		ref: l,
		className: t(n.root, o),
		style: u ? {
			"--_size": u,
			...s
		} : s,
		...a ? {
			role: "img",
			"aria-label": a
		} : {},
		...c,
		children: /* @__PURE__ */ r(e, { className: n.art })
	});
});
export { i as ArtMark };

//# sourceMappingURL=ArtMark.js.map